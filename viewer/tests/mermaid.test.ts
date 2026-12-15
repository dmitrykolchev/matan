import { describe, expect, it } from 'vitest';
import {
  contrastTextForFill,
  detectMermaidDiagramKind,
  parseMermaidDiagram,
  type FlowchartLayout,
  type SequenceLayout,
  type StateDiagramLayout,
} from '../src/domain/mermaid';

describe('Mermaid flowchart parser & layout', () => {
  it('parses flowchart TD with all major shapes and edge types', () => {
    const src = `---
title: Доказательство теоремы
---
flowchart TD
  %% Входные данные
  A([Старт]) --> B[Читаем $f(x)$]
  B --> C{Непрерывна?}
  C -->|Да| D[(База знаний)]
  C -.->|Нет| E((Стоп))
  D ==> F[[Подпрограмма]]
  F --> G{{Гексагон}}
  G --> H[/Трапеция\\]
  H --> I>Флаг]
  I --- J(((Конец)))`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('flowchart');
    expect(res.title).toBe('Доказательство теоремы');

    const layout = res.layout as FlowchartLayout;
    expect(layout.direction).toBe('TD');
    expect(layout.nodes).toHaveLength(10);
    expect(layout.edges).toHaveLength(9);

    const byId = new Map(layout.nodes.map((n) => [n.id, n]));
    expect(byId.get('A')?.shape).toBe('stadium');
    expect(byId.get('B')?.shape).toBe('rect');
    expect(byId.get('C')?.shape).toBe('diamond');
    expect(byId.get('D')?.shape).toBe('cylinder');
    expect(byId.get('E')?.shape).toBe('circle');
    expect(byId.get('F')?.shape).toBe('subroutine');
    expect(byId.get('G')?.shape).toBe('hexagon');
    expect(byId.get('H')?.shape).toBe('trapezoid');
    expect(byId.get('I')?.shape).toBe('flag');
    expect(byId.get('J')?.shape).toBe('doublecircle');

    // In TD direction, A should sit above B which sits above C
    expect(byId.get('A')!.y).toBeLessThan(byId.get('B')!.y);
    expect(byId.get('B')!.y).toBeLessThan(byId.get('C')!.y);

    // Every edge must have a non-empty SVG path
    for (const edge of layout.edges) {
      expect(edge.path).toMatch(/^M\s+/);
    }
    expect(layout.edges[2].label).toBe('Да');
    expect(layout.edges[3].lineStyle).toBe('dashed');
    expect(layout.edges[4].lineStyle).toBe('thick');
  });

  it('supports LR/RL/BT directions, chained edges, and & fanout', () => {
    const src = `flowchart LR
      A & B --> C --> D
      C -- обратно --> A`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    const layout = res.layout as FlowchartLayout;
    expect(layout.direction).toBe('LR');
    expect(layout.nodes.map((n) => n.id)).toEqual(['A', 'B', 'C', 'D']);
    expect(layout.edges).toHaveLength(4);
    expect(layout.edges[3].label).toBe('обратно');

    const byId = new Map(layout.nodes.map((n) => [n.id, n]));
    expect(byId.get('A')!.x).toBeLessThan(byId.get('C')!.x);
    expect(byId.get('C')!.x).toBeLessThan(byId.get('D')!.x);
  });

  it('lays out nested subgraphs enclosing all child nodes', () => {
    const src = `graph TB
      subgraph outer [Внешний блок]
        subgraph inner [Внутренний блок]
          N1[Шаг 1] --> N2[Шаг 2]
        end
        N2 --> N3[Шаг 3]
      end
      N3 --> N4[Итог]`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    const layout = res.layout as FlowchartLayout;
    expect(layout.subgraphs).toHaveLength(2);

    const outer = layout.subgraphs.find((s) => s.id === 'outer')!;
    const inner = layout.subgraphs.find((s) => s.id === 'inner')!;
    const n1 = layout.nodes.find((n) => n.id === 'N1')!;
    const n3 = layout.nodes.find((n) => n.id === 'N3')!;

    expect(inner.x).toBeLessThanOrEqual(n1.x);
    expect(inner.x + inner.width).toBeGreaterThanOrEqual(n1.x + n1.width);
    expect(outer.x).toBeLessThanOrEqual(inner.x);
    expect(outer.x + outer.width).toBeGreaterThanOrEqual(n3.x + n3.width);
    expect(outer.y).toBeLessThanOrEqual(inner.y);
  });

  it('applies classDef, class, and ::: class styling safely', () => {
    const src = `flowchart LR
      classDef warn fill:#fef3c7,stroke:#d97706,color:#92400e
      A[OK]:::warn --> B[Check]
      class B warn`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    const layout = res.layout as FlowchartLayout;
    expect(layout.nodes[0].style?.fill).toBe('#fef3c7');
    expect(layout.nodes[1].style?.stroke).toBe('#d97706');
  });
});

describe('Mermaid sequenceDiagram parser & layout', () => {
  it('parses participants, actors, autonumber, activations, notes, and fragments', () => {
    const src = `sequenceDiagram
      autonumber
      actor U as Пользователь
      participant C as Клиент
      participant S as Сервер API

      U->>+C: Запрос главы
      alt Кэш актуален
        C-->>U: Ответ из кэша
      else Нужно обновление
        C->>+S: GET /chapter
        Note right of S: Проверка версии
        S-->>-C: Markdown payload
        C-->>-U: Отрисовка текста
      end
      loop Синхронизация
        C->>C: Индексация ссылок
      end`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('sequence');

    const layout = res.layout as SequenceLayout;
    expect(layout.participants).toHaveLength(3);
    expect(layout.participants[0].kind).toBe('actor');
    expect(layout.participants[0].alias).toBe('Пользователь');
    expect(layout.participants[0].x).toBeLessThan(layout.participants[1].x);
    expect(layout.participants[1].x).toBeLessThan(layout.participants[2].x);

    expect(layout.messages).toHaveLength(6);
    expect(layout.messages[0].numberLabel).toBe('1');
    expect(layout.messages[5].isSelf).toBe(true);
    expect(layout.activations.length).toBeGreaterThanOrEqual(2);
    expect(layout.notes).toHaveLength(1);
    expect(layout.blocks.some((b) => b.kind === 'alt' && b.dividers.length === 1)).toBe(true);
    expect(layout.blocks.some((b) => b.kind === 'loop')).toBe(true);
    expect(layout.width).toBeGreaterThan(280);
    expect(layout.height).toBeGreaterThan(200);
  });

  it('supports box grouping and Note over multiple participants', () => {
    const src = `sequenceDiagram
      box Backend Services
        participant auth-svc as Auth
        participant db-svc as DB
      end
      auth-svc->>db-svc: SELECT user
      Note over auth-svc,db-svc: Внутри транзакции`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    const layout = res.layout as SequenceLayout;
    expect(layout.boxes).toHaveLength(1);
    expect(layout.boxes[0].label).toBe('Backend Services');
    expect(layout.notes).toHaveLength(1);
    expect(layout.notes[0].width).toBeGreaterThan(100);
  });
});

describe('Mermaid stateDiagram parser & layout', () => {
  it('parses stateDiagram-v2 with initial/final, composite states, concurrent regions, and notes', () => {
    const src = `stateDiagram-v2
      direction LR
      [*] --> Idle
      Idle --> Running : старт
      state Running {
        [*] --> Reading
        Reading --> Verifying : готово
        --
        [*] --> Logging
      }
      state check <<choice>>
      Running --> check
      check --> Done : ok
      check --> Idle : retry
      Done --> [*]
      note right of Idle : Ожидание ввода`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('state');

    const layout = res.layout as StateDiagramLayout;
    expect(layout.direction).toBe('LR');

    const startNodes = layout.nodes.filter((n) => n.stateRole === 'start');
    const endNodes = layout.nodes.filter((n) => n.stateRole === 'end');
    expect(startNodes).toHaveLength(1);
    expect(endNodes).toHaveLength(1);

    const running = layout.nodes.find((n) => n.id === 'Running')!;
    expect(running.stateRole).toBe('composite');
    expect(running.regions).toHaveLength(2);
    expect(running.regions![0].nodes.length).toBeGreaterThanOrEqual(2);
    expect(running.regions![1].nodes.length).toBeGreaterThanOrEqual(1);

    const choice = layout.nodes.find((n) => n.id === 'check')!;
    expect(choice.stateRole).toBe('choice');
    expect(choice.shape).toBe('diamond');

    const idle = layout.nodes.find((n) => n.id === 'Idle')!;
    expect(idle.notes).toHaveLength(1);
    expect(idle.notes![0].side).toBe('right');
  });

  it('keeps a composite-state chain compact with readable non-overlapping labels', () => {
    const overlap = (
      a: { x: number; y: number; width: number; height: number },
      b: { x: number; y: number; width: number; height: number }
    ) =>
      !(
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      );

    const parsed = parseMermaidDiagram(`stateDiagram-v2
      [*] --> pending : "Bff/App: IAclTranslator.SerializeRequest()"
      state pending {
        [*] --> ready_for_send
      }
      pending --> in_flight : "AcquireLease (token++)"
      state in_flight {
        [*] --> executing_send : "Доступен ТОЛЬКО IAclSendGateway"
      }
      in_flight --> completed : "Accepted + MarkCompleted(token)"
      in_flight --> pending : "TransientRejected (429/503) + ScheduleRetry(token)"
      in_flight --> dead_letter : "PermanentRejected (400/422) + ParseErrorPayload()"
      in_flight --> unknown : "GatewaySendOutcome.Unknown (Таймаут/обрыв)"
      state unknown {
        [*] --> probing : "Доступен ТОЛЬКО IAclProbeGateway (SendAsync запрещен)"
      }
      unknown --> unknown : "Inconclusive (сеть/429) или истечение lease (token++)"
      unknown --> completed : "Probe: Exists == true + совпадение семантики"
      unknown --> pending : "Probe: Exists == false (404 гарантирован внешней системой)"
      unknown --> dead_letter : "Probe: Ошибка контракта / расхождение PayloadHash"
      completed --> [*]
      dead_letter --> [*] : "Эскалация на Уровень 2 (Человек)"`);
    expect(parsed.ok).toBe(true);
    const layout = parsed.layout as StateDiagramLayout;

    // Compact portrait canvas, not a stretched one (regression guard for the
    // shared compaction pass: ~1077x1231 for this diagram).
    expect(layout.width).toBeLessThan(1200);
    expect(layout.height).toBeLessThan(1400);

    for (const node of layout.nodes) {
      for (const region of node.regions ?? []) {
        expect(region.x).toBeGreaterThanOrEqual(node.x);
        expect(region.y).toBeGreaterThanOrEqual(node.y);
        expect(region.x + region.width).toBeLessThanOrEqual(node.x + node.width);
        expect(region.y + region.height).toBeLessThanOrEqual(node.y + node.height);
      }
    }

    let labelled = 0;
    for (const edge of layout.edges) {
      if (!edge.labelPos) continue;
      labelled++;
      const box = {
        x: edge.labelPos.x - edge.labelPos.width / 2,
        y: edge.labelPos.y - edge.labelPos.height / 2,
        width: edge.labelPos.width,
        height: edge.labelPos.height,
      };
      for (const node of layout.nodes) {
        expect(overlap(box, node), `label ${edge.from}->${edge.to} vs ${node.id}`).toBe(false);
      }
    }
    expect(labelled).toBeGreaterThanOrEqual(10);
  });
});

describe('Mermaid diagnostics & detection', () => {
  it('detects supported kinds cleanly and reports errors for unsupported or empty inputs', () => {
    expect(detectMermaidDiagramKind('flowchart LR\nA-->B')).toBe('flowchart');
    expect(detectMermaidDiagramKind('sequenceDiagram\nA->>B: hi')).toBe('sequence');
    expect(detectMermaidDiagramKind('stateDiagram-v2\n[*]-->A')).toBe('state');
    expect(detectMermaidDiagramKind('pie\n"A": 10')).toBeNull();

    const empty = parseMermaidDiagram('   ');
    expect(empty.ok).toBe(false);
    expect(empty.errors.length).toBeGreaterThan(0);

    const unsupported = parseMermaidDiagram('pie\n"X": 50');
    expect(unsupported.ok).toBe(false);
    expect(unsupported.errors[0]).toContain('Unsupported');
  });

  it('computes readable contrast ink for custom fills and generous Cyrillic/sequence label boxes', () => {
    expect(contrastTextForFill('#fef3c7')).toBe('#0f172a');
    expect(contrastTextForFill('#1e293b')).toBe('#f8fafc');
    expect(contrastTextForFill('rgb(255, 240, 200)')).toBe('#0f172a');
    expect(contrastTextForFill(undefined)).toBeUndefined();

    const flow = parseMermaidDiagram(`flowchart TD
      A{Непрерывна ли функция на отрезке?} --> B[Исследование сходимости ряда]`);
    expect(flow.ok).toBe(true);
    const fLayout = flow.layout as FlowchartLayout;
    const diamond = fLayout.nodes.find((n) => n.id === 'A')!;
    const rect = fLayout.nodes.find((n) => n.id === 'B')!;
    expect(diamond.width).toBeGreaterThan(220);
    expect(diamond.height).toBeGreaterThan(68);
    expect(rect.width).toBeGreaterThan(200);

    const seq = parseMermaidDiagram(`sequenceDiagram
      participant A as Источник
      participant B as Приёмник
      A->>B: Проверка длинного кириллического сообщения
      B->>B: Самопроверка`);
    expect(seq.ok).toBe(true);
    const sLayout = seq.layout as SequenceLayout;
    expect(sLayout.messages[0].labelWidth).toBeGreaterThan(160);
    expect(sLayout.messages[0].labelHeight).toBeGreaterThan(20);
    expect(sLayout.messages[1].labelWidth).toBeGreaterThan(80);
  });

  it('prevents overlapping between disconnected components, sibling subgraphs, and long edge labels', () => {
    const overlap = (
      a: { x: number; y: number; width: number; height: number },
      b: { x: number; y: number; width: number; height: number }
    ) =>
      !(
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      );

    // 1. Disconnected subgraphs with long titles & uneven depths
    const disconnected = parseMermaidDiagram(`flowchart TD
      subgraph sg1 [Первый длинный модуль]
        A1[Вход] --> B1[Шаг 1]
        A1 --> B2[Шаг 2]
        A1 --> B3[Шаг 3]
      end
      subgraph sg2 [Второй модуль]
        A2[Старт] --> B4[Финал]
      end`);
    expect(disconnected.ok).toBe(true);
    const dLayout = disconnected.layout as FlowchartLayout;
    expect(dLayout.subgraphs).toHaveLength(2);
    expect(overlap(dLayout.subgraphs[0], dLayout.subgraphs[1])).toBe(false);
    for (let i = 0; i < dLayout.nodes.length; i++) {
      for (let j = i + 1; j < dLayout.nodes.length; j++) {
        expect(overlap(dLayout.nodes[i], dLayout.nodes[j])).toBe(false);
      }
    }

    // 2. Connected graph with uneven sibling subgraphs & long spanning edge
    const connected = parseMermaidDiagram(`flowchart TD
      Start([Начало]) --> A1[Ветвь 1]
      Start --> A2[Ветвь 2]
      subgraph left [Левый блок]
        A1 --> B1[Узел 1]
        A1 --> B2[Узел 2]
        A1 --> B3[Узел 3]
      end
      subgraph right [Правый блок]
        A2 --> B4[Узел 4]
      end
      B1 & B4 --> Finish([Итог])
      Start -->|обходной путь| Finish`);
    expect(connected.ok).toBe(true);
    const cLayout = connected.layout as FlowchartLayout;
    const sgLeft = cLayout.subgraphs.find((s) => s.id === 'left')!;
    const sgRight = cLayout.subgraphs.find((s) => s.id === 'right')!;
    expect(overlap(sgLeft, sgRight)).toBe(false);

    // Every non-member node must sit strictly outside sgLeft & sgRight
    const a2 = cLayout.nodes.find((n) => n.id === 'A2')!;
    expect(overlap(a2, sgLeft)).toBe(false);

    for (let i = 0; i < cLayout.nodes.length; i++) {
      for (let j = i + 1; j < cLayout.nodes.length; j++) {
        expect(overlap(cLayout.nodes[i], cLayout.nodes[j])).toBe(false);
      }
    }

    // Edge label must not overlap any node box
    const skipEdge = cLayout.edges.find((e) => e.label === 'обходной путь')!;
    expect(skipEdge.labelPos).toBeDefined();
    const lpBox = {
      x: skipEdge.labelPos!.x - skipEdge.labelPos!.width / 2,
      y: skipEdge.labelPos!.y - skipEdge.labelPos!.height / 2,
      width: skipEdge.labelPos!.width,
      height: skipEdge.labelPos!.height,
    };
    for (const node of cLayout.nodes) {
      expect(overlap(lpBox, node)).toBe(false);
    }
  });

  it('keeps stateDiagram-v2 transition labels and back-edges outside composite states without overlap', () => {
    const overlap = (
      a: { x: number; y: number; width: number; height: number },
      b: { x: number; y: number; width: number; height: number }
    ) =>
      !(
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      );

    const parsed = parseMermaidDiagram(`stateDiagram-v2
      [*] --> Idle
      Idle --> Running : запуск
      Running --> Idle : сброс
      Running --> Done : готово
      Done --> Idle : повтор
      state Running {
        [*] --> Init
        Init --> Active : старт
        Active --> Busy : нагрузка
        --
        [*] --> Log
        Log --> Flush : запись
      }`);
    expect(parsed.ok).toBe(true);
    const layout = parsed.layout as StateDiagramLayout;

    // Nodes must not overlap
    for (let i = 0; i < layout.nodes.length; i++) {
      for (let j = i + 1; j < layout.nodes.length; j++) {
        expect(overlap(layout.nodes[i], layout.nodes[j])).toBe(false);
      }
    }

    const labelBoxes: Array<{ x: number; y: number; width: number; height: number }> = [];
    for (const edge of layout.edges) {
      if (!edge.labelPos) continue;
      const box = {
        x: edge.labelPos.x - edge.labelPos.width / 2,
        y: edge.labelPos.y - edge.labelPos.height / 2,
        width: edge.labelPos.width,
        height: edge.labelPos.height,
      };
      for (const node of layout.nodes) {
        expect(overlap(box, node)).toBe(false);
      }
      for (const prev of labelBoxes) {
        expect(overlap(box, prev)).toBe(false);
      }
      labelBoxes.push(box);
    }
    expect(labelBoxes.length).toBe(4);
  });

  it('keeps cross-linked sibling subgraphs side-by-side without wrapping or stretching width', () => {
    const overlap = (
      a: { x: number; y: number; width: number; height: number },
      b: { x: number; y: number; width: number; height: number }
    ) =>
      !(
        a.x + a.width <= b.x ||
        b.x + b.width <= a.x ||
        a.y + a.height <= b.y ||
        b.y + b.height <= a.y
      );

    const parsed = parseMermaidDiagram(`flowchart TD
      subgraph S1 [Первый сервис]
        A1[Получить] --> A2[Проверить] --> A3[Сохранить]
      end
      subgraph S2 [Второй сервис]
        B1[Принять] --> B2[Обработать] --> B3[Отправить]
      end
      A1 --> B2
      A2 --> B3
      B1 --> A3`);
    expect(parsed.ok).toBe(true);
    const layout = parsed.layout as FlowchartLayout;
    const s1 = layout.subgraphs.find((s) => s.id === 'S1')!;
    const s2 = layout.subgraphs.find((s) => s.id === 'S2')!;
    expect(overlap(s1, s2)).toBe(false);
    expect(layout.width).toBeLessThan(650);
  });

  it('compacts wide flowcharts instead of stranding boundary nodes across the canvas', () => {
    const parsed = parseMermaidDiagram(`flowchart TB
      subgraph Tests ["Контур верификации (Tier C)"]
        FsCheck["FsCheck + CEGIS Corpus"]
        Oracle["FaultInjectionGatewayOracle"]
        FakeTime["FakeTimeProvider"]
      end
      subgraph Core ["Чистое ядро и контракты (Zero I/O)"]
        ITrans["«interface»<br/>IAclTranslator&lt;TReq, TRes&gt;"]
        ISend["«interface»<br/>IAclSendGateway"]
        IProbe["«interface»<br/>IAclProbeGateway"]
        IRepo["«interface»<br/>IOutboxRepository"]
        Dispatcher["OutboxDispatcher"]
      end
      subgraph ACL ["ACL-модули (1С / BroadView / ФИПС)"]
        Translator["ConcreteTranslator<br/>(Pure: Parse / Serialize)"]
        SendGw["ConcreteGateway<br/>(Bulkhead HttpClient + RateLimiter)"]
      end
      subgraph Infra ["Инфраструктура (.NET 11 + PG)"]
        Worker["OutboxBackgroundWorker"]
        PgRepo["PostgresOutboxRepository<br/>(fencing_token + lease_until)"]
        BffOrService["Bff / Domain Command Handler"]
      end
      BffOrService -->|"1. SerializeRequest()"| ITrans
      BffOrService -->|"2. EnqueueAsync(Envelope)"| IRepo
      Worker -->|"AcquireLeaseAsync()"| IRepo
      Worker --> Dispatcher
      Dispatcher -->|"State == Pending"| ISend
      Dispatcher -->|"State == Unknown"| IProbe
      Dispatcher -->|"ParseResponse / ParseProbe / ParseError"| ITrans
      Dispatcher -->|"Commit / Transition"| IRepo
      Translator -.->|implements| ITrans
      SendGw -.->|implements| ISend
      SendGw -.->|implements| IProbe
      PgRepo -.->|implements| IRepo
      FsCheck -->|"Прямой fuzzing"| Translator
      FsCheck --> Dispatcher
      Oracle -.->|implements| ISend
      Oracle -.->|implements| IProbe
      Oracle --> FakeTime
      Worker -->|"TimeProvider (UTC)"| FakeTime`);
    expect(parsed.ok).toBe(true);
    const layout = parsed.layout as FlowchartLayout;
    // Regression guard: neighbour-averaging used to strand boundary nodes
    // thousands of pixels away from their clusters (width ~5400 for this graph).
    expect(layout.width).toBeLessThan(3200);
    expect(layout.height).toBeGreaterThan(300);
    const boxes = layout.subgraphs;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const disjoint =
          a.x + a.width <= b.x ||
          b.x + b.width <= a.x ||
          a.y + a.height <= b.y ||
          b.y + b.height <= a.y;
        expect(disjoint, `${a.id} vs ${b.id}`).toBe(true);
      }
    }
  });
});

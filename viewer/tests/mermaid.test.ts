import { describe, expect, it } from 'vitest';
import {
  detectMermaidDiagramKind,
  extractMermaidFrontmatter,
  extractSvgDimensions,
  parseMermaidDiagram,
} from '../src/domain/mermaid';

describe('Mermaid frontmatter & kind detection', () => {
  it('extracts YAML frontmatter title and strips frontmatter block', () => {
    const src = `---
title: "Архитектура модуля"
---
flowchart TD
  A --> B`;

    const fm = extractMermaidFrontmatter(src);
    expect(fm.title).toBe('Архитектура модуля');
    expect(fm.body.trim().startsWith('flowchart TD')).toBe(true);
    expect(detectMermaidDiagramKind(src)).toBe('flowchart');
  });

  it('detects all supported diagram kinds', () => {
    expect(detectMermaidDiagramKind('flowchart LR\n  A --> B')).toBe('flowchart');
    expect(detectMermaidDiagramKind('flowchart\n  A --> B')).toBe('flowchart');
    expect(detectMermaidDiagramKind('graph TB;\n  A --> B')).toBe('flowchart');
    expect(detectMermaidDiagramKind('sequenceDiagram\n  A->>B: ping')).toBe('sequence');
    expect(detectMermaidDiagramKind('stateDiagram-v2\n  [*] --> Ready')).toBe('state');
    expect(detectMermaidDiagramKind('classDiagram\n  class A')).toBe('class');
    expect(detectMermaidDiagramKind('erDiagram\n  A ||--o{ B : has')).toBe('er');
    expect(detectMermaidDiagramKind('xychart-beta\n  bar [1, 2, 3]')).toBe('xychart');
    expect(detectMermaidDiagramKind('pie\n  "A" : 10')).toBeNull();
    expect(detectMermaidDiagramKind('   \n%% comment only\n')).toBeNull();
  });
});

describe('Mermaid rendering via beautiful-mermaid', () => {
  it('renders complex flowchart TB with nested subgraphs, styling, and Cyrillic labels', () => {
    const src = `---
title: Контур ACL и Outbox
---
flowchart TB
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
    Worker -->|"TimeProvider (UTC)"| FakeTime`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('flowchart');
    expect(res.title).toBe('Контур ACL и Outbox');
    expect(res.errors).toEqual([]);
    expect(res.svg).toContain('<svg ');
    expect(res.svg).toContain('Контур верификации (Tier C)');
    expect(res.svg).toContain('OutboxDispatcher');
    expect(res.svg).toContain('PostgresOutboxRepository');
    expect(res.svg).toContain('SerializeRequest()');
    expect(res.width).toBeGreaterThan(200);
    expect(res.height).toBeGreaterThan(200);
  });

  it('normalizes bare flowchart header without explicit direction', () => {
    const res = parseMermaidDiagram('flowchart\n  A[Start] --> B[End]');
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('flowchart');
    expect(res.svg).toContain('<svg ');
    expect(res.svg).toContain('Start');
    expect(res.svg).toContain('End');
  });

  it('renders stateDiagram-v2 with composite states, concurrent regions, and transitions', () => {
    const src = `stateDiagram-v2
      direction LR
      [*] --> pending : "SerializeRequest()"
      state pending {
        [*] --> ready_for_send
      }
      pending --> in_flight : "AcquireLease"
      state in_flight {
        [*] --> executing_send
        --
        [*] --> monitoring_lease
      }
      in_flight --> completed : "2xx"
      in_flight --> dead_letter : "fatal"
      completed --> [*]
      dead_letter --> [*]`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('state');
    expect(res.svg).toContain('<svg ');
    expect(res.svg).toContain('pending');
    expect(res.svg).toContain('in_flight');
    expect(res.svg).toContain('ready_for_send');
    expect(res.svg).toContain('executing_send');
    expect(res.svg).toContain('monitoring_lease');
    expect(res.width).toBeGreaterThan(200);
    expect(res.height).toBeGreaterThan(100);
  });

  it('renders sequenceDiagram with actors, boxes, autonumber, and fragments', () => {
    const src = `sequenceDiagram
      autonumber
      actor User as Пользователь
      box Backend
        participant API
        participant DB
      end
      User->>+API: Запрос главы
      alt в кэше
        API-->>User: 200 OK
      else чтение БД
        API->>DB: SELECT *
        DB-->>API: rows
        API-->>-User: 200 OK
      end`;

    const res = parseMermaidDiagram(src);
    expect(res.ok).toBe(true);
    expect(res.kind).toBe('sequence');
    expect(res.svg).toContain('<svg ');
    expect(res.svg).toContain('Пользователь');
    expect(res.svg).toContain('Запрос главы');
    expect(res.svg).toContain('SELECT *');
    expect(res.svg).toContain('alt [в кэше]');
    expect(res.width).toBeGreaterThan(200);
    expect(res.height).toBeGreaterThan(150);
  });

  it('supports classDiagram, erDiagram, and xychart-beta', () => {
    const cls = parseMermaidDiagram(`classDiagram
      class Vector {
        +double x
        +double y
        +norm() double
      }`);
    expect(cls.ok).toBe(true);
    expect(cls.kind).toBe('class');
    expect(cls.svg).toContain('Vector');

    const er = parseMermaidDiagram(`erDiagram
      AUTHOR ||--o{ BOOK : writes`);
    expect(er.ok).toBe(true);
    expect(er.kind).toBe('er');
    expect(er.svg).toContain('AUTHOR');

    const xy = parseMermaidDiagram(`xychart-beta
      title "Convergence"
      x-axis [1, 2, 3]
      bar [10, 20, 30]`);
    expect(xy.ok).toBe(true);
    expect(xy.kind).toBe('xychart');
    expect(xy.svg).toContain('Convergence');
  });

  it('applies theme colors and transparent/opaque background options to SVG output', () => {
    const darkTransparent = parseMermaidDiagram('flowchart LR\n  A --> B', {
      bg: '#090d16',
      fg: '#f8fafc',
      line: '#64748b',
      accent: '#6366f1',
      muted: '#94a3b8',
      surface: '#111827',
      border: '#1e293b',
      transparent: true,
    });

    expect(darkTransparent.ok).toBe(true);
    expect(darkTransparent.svg).toContain('--bg:#090d16');
    expect(darkTransparent.svg).toContain('--fg:#f8fafc');
    expect(darkTransparent.svg).toContain('--accent:#6366f1');
    expect(darkTransparent.svg).not.toContain('background:var(--bg)');

    const lightOpaque = parseMermaidDiagram('flowchart LR\n  A --> B', {
      bg: '#f8fafc',
      fg: '#0f172a',
      transparent: false,
    });

    expect(lightOpaque.ok).toBe(true);
    expect(lightOpaque.svg).toContain('--bg:#f8fafc');
    expect(lightOpaque.svg).toContain('background:var(--bg)');
  });

  it('extracts SVG dimensions from viewBox and handles empty or invalid specs safely', () => {
    expect(extractSvgDimensions('<svg viewBox="0 0 842.5 310.25" width="842.5" height="310.25"></svg>')).toEqual({
      width: 842.5,
      height: 310.25,
    });

    const empty = parseMermaidDiagram('   \n%% nothing here\n');
    expect(empty.ok).toBe(false);
    expect(empty.svg).toBeNull();
    expect(empty.errors.length).toBeGreaterThan(0);

    const unsupported = parseMermaidDiagram('pie\n  "A" : 10');
    expect(unsupported.ok).toBe(false);
    expect(unsupported.svg).toBeNull();
    expect(unsupported.errors.length).toBeGreaterThan(0);
  });
});

export function handleAiRoutes(ctx, req, res, url) {
  const {
    json,
    readJson,
    isLoopback,
    resolveAiServerConfig,
    validateAiUpstreamBaseUrl,
    sanitizeAiErrorText,
    extractChatContent,
    extractChatReasoning,
    DEFAULT_JSON_LIMIT,
    EDIT_JSON_LIMIT,
  } = ctx;

  if (url.pathname === '/api/ai/status' && req.method === 'GET') {
    const srv = resolveAiServerConfig();
    json(res, 200, {
      ok: true,
      proxyAvailable: true,
      hasServerKey: Boolean(srv.apiKey),
      defaultBaseUrl: srv.defaultBaseUrl,
      defaultModel: srv.defaultModel,
    });
    return true;
  }

  if (url.pathname === '/api/ai/test' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const srv = resolveAiServerConfig();
      const requestedUrl = String(body.baseUrl || srv.defaultBaseUrl || '').trim();
      const requestedModel = String(body.model || srv.defaultModel || '').trim();
      // loopback AI endpoints are allowed for requests that come from the
      // server machine itself (the owner's own Ollama / LM Studio), also in
      // the web library mode; remote requesters stay blocked from loopback
      const allowPrivateAndLoopback = isLoopback(req);
      const check = await validateAiUpstreamBaseUrl(requestedUrl, { allowPrivateAndLoopback });
      if (!check.ok) {
        json(res, check.code === 'unreachable' ? 502 : 400, {
          ok: false,
          code: check.code,
          message: check.message,
          hasServerKey: Boolean(srv.apiKey),
        });
        return;
      }
      if (!check.isLocal && !srv.apiKey) {
        json(res, 400, {
          ok: false,
          code: 'missing_key',
          message: 'MATAN_AI_API_KEY is not set on the server',
          hasServerKey: false,
          isLocal: false,
        });
        return;
      }

      const headers = { Accept: 'application/json' };
      if (srv.apiKey && (check.protocol === 'https:' || check.isLocal)) {
        headers.Authorization = `Bearer ${srv.apiKey}`;
      }
      const startedAt = Date.now();
      try {
        const upstream = await fetch(`${check.baseUrl}/models`, {
          method: 'GET',
          headers,
          redirect: 'manual',
          signal: AbortSignal.timeout(10000),
        });
        const latencyMs = Date.now() - startedAt;
        const contentType = String(upstream.headers.get('content-type') || '');
        if (upstream.status === 401 || upstream.status === 403) {
          json(res, 200, {
            ok: false,
            code: 'auth_error',
            message: `Provider rejected credentials (HTTP ${upstream.status})`,
            latencyMs,
            hasServerKey: Boolean(srv.apiKey),
            isLocal: check.isLocal,
          });
          return;
        }
        if (!upstream.ok) {
          json(res, 200, {
            ok: false,
            code: 'upstream_error',
            message: `Provider responded with HTTP ${upstream.status}`,
            latencyMs,
            hasServerKey: Boolean(srv.apiKey),
            isLocal: check.isLocal,
          });
          return;
        }
        if (!contentType.includes('json')) {
          json(res, 200, {
            ok: false,
            code: 'invalid_response',
            message: 'Provider did not return JSON (check the /v1 path in Base URL)',
            latencyMs,
            hasServerKey: Boolean(srv.apiKey),
            isLocal: check.isLocal,
          });
          return;
        }
        const data = await upstream.json().catch(() => null);
        const rawList = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
        const models = rawList
          .map((m) => (typeof m?.id === 'string' ? m.id : typeof m?.name === 'string' ? m.name : ''))
          .filter(Boolean)
          .slice(0, 80);
        const modelFound = !requestedModel || models.length === 0 || models.includes(requestedModel);
        json(res, 200, {
          ok: true,
          latencyMs,
          modelsCount: rawList.length,
          models,
          modelFound,
          hasServerKey: Boolean(srv.apiKey),
          isLocal: check.isLocal,
        });
      } catch (err) {
        json(res, 200, {
          ok: false,
          code: 'unreachable',
          message: sanitizeAiErrorText(err?.message || 'Could not reach AI provider'),
          hasServerKey: Boolean(srv.apiKey),
          isLocal: check.isLocal,
        });
      }
    });
    return true;
  }

  if (url.pathname === '/api/ai/chat' && req.method === 'POST') {
    // the larger limit leaves room for base64 image attachments
    readJson(req, EDIT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const srv = resolveAiServerConfig();
      const requestedUrl = String(body.baseUrl || srv.defaultBaseUrl || '').trim();
      const requestedModel = String(body.model || srv.defaultModel || '').trim();
      // loopback AI endpoints are allowed for requests that come from the
      // server machine itself (the owner's own Ollama / LM Studio), also in
      // the web library mode; remote requesters stay blocked from loopback
      const allowPrivateAndLoopback = isLoopback(req);
      const check = await validateAiUpstreamBaseUrl(requestedUrl, { allowPrivateAndLoopback });
      if (!check.ok) {
        json(res, check.code === 'unreachable' ? 502 : 400, {
          ok: false,
          code: check.code,
          message: check.message,
        });
        return;
      }
      if (!requestedModel) {
        json(res, 400, { ok: false, code: 'missing_model', message: 'Model name is not configured' });
        return;
      }
      if (!check.isLocal && !srv.apiKey) {
        json(res, 400, {
          ok: false,
          code: 'missing_key',
          message: 'MATAN_AI_API_KEY is not set on the server',
        });
        return;
      }

      const rawMessages = Array.isArray(body.messages) ? body.messages : [];
      const messages = rawMessages
        .slice(-40)
        .filter(
          (m) =>
            m &&
            (m.role === 'system' || m.role === 'user' || m.role === 'assistant') &&
            (typeof m.content === 'string'
              ? m.content.trim().length > 0
              : Array.isArray(m.content) && m.content.length > 0)
        )
        .map((m) => ({
          role: m.role,
          // plain text is capped; part arrays (text + image_url) pass through
          content:
            typeof m.content === 'string' ? m.content.slice(0, 140000) : m.content,
        }));
      if (!messages.length) {
        json(res, 400, { ok: false, code: 'invalid_request', message: 'Messages array is empty' });
        return;
      }

      const rawTemp = Number(body.temperature);
      const temperature = Number.isFinite(rawTemp) ? Math.max(0, Math.min(1.5, rawTemp)) : 0.3;
      const rawMaxTokens = Number(body.maxTokens);
      // 0 means Auto (let the upstream model pick its own output cap);
      // positive values are clamped up to 32768 so reasoning models have headroom
      const hasExplicitMaxTokens = rawMaxTokens !== 0;
      const maxTokens =
        hasExplicitMaxTokens && Number.isFinite(rawMaxTokens)
          ? Math.max(64, Math.min(32768, Math.round(rawMaxTokens)))
          : 8192;
      const rawEffort = String(body.reasoningEffort || '').trim().toLowerCase();
      const reasoningEffort =
        rawEffort === 'low' || rawEffort === 'medium' || rawEffort === 'high' ? rawEffort : '';

      const wantsStream = body.stream === true;
      const headers = {
        'Content-Type': 'application/json',
        Accept: wantsStream ? 'text/event-stream' : 'application/json',
      };
      if (srv.apiKey && (check.protocol === 'https:' || check.isLocal)) {
        headers.Authorization = `Bearer ${srv.apiKey}`;
      }

      const upstreamPayload = {
        model: requestedModel,
        messages,
        temperature,
        ...(hasExplicitMaxTokens ? { max_tokens: maxTokens } : {}),
        ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
        ...(wantsStream ? { stream: true } : {}),
      };

      try {
        // streaming: the upstream SSE body is piped through as it arrives;
        // a client disconnect aborts the upstream generation, and a missing
        // response head within 45s counts as a timeout
        const upstreamController = new AbortController();
        const connectTimer = setTimeout(() => upstreamController.abort(), 45000);
        res.on('close', () => {
          clearTimeout(connectTimer);
          if (!res.writableFinished) upstreamController.abort();
        });
        const upstream = await fetch(`${check.baseUrl}/chat/completions`, {
          method: 'POST',
          headers,
          body: JSON.stringify(upstreamPayload),
          redirect: 'manual',
          signal: wantsStream ? upstreamController.signal : AbortSignal.timeout(120000),
        });
        clearTimeout(connectTimer);
        const contentType = String(upstream.headers.get('content-type') || '');
        if (upstream.status === 401 || upstream.status === 403) {
          json(res, 502, {
            ok: false,
            code: 'auth_error',
            message: `Provider rejected credentials (HTTP ${upstream.status})`,
          });
          return;
        }
        if (upstream.status === 429) {
          json(res, 429, {
            ok: false,
            code: 'rate_limited',
            message: 'Provider rate limit exceeded',
          });
          return;
        }
        if (!upstream.ok) {
          let detail = `HTTP ${upstream.status}`;
          if (contentType.includes('json')) {
            const errData = await upstream.json().catch(() => null);
            const msg = errData?.error?.message || errData?.message;
            if (typeof msg === 'string' && msg.trim()) detail = sanitizeAiErrorText(msg);
          }
          json(res, 502, {
            ok: false,
            code: upstream.status === 404 ? 'not_found' : 'upstream_error',
            message: detail,
          });
          return;
        }
        if (wantsStream && !contentType.includes('json')) {
          // SSE passthrough: the OpenAI-style stream is forwarded byte for
          // byte; the renderer parses the data lines itself
          res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
          });
          try {
            for await (const chunk of upstream.body) {
              res.write(chunk);
            }
          } catch {
            // the client went away or the upstream broke mid-stream
          }
          res.end();
          return;
        }
        if (!contentType.includes('json')) {
          json(res, 502, {
            ok: false,
            code: 'invalid_response',
            message: 'Provider returned non-JSON response (check Base URL)',
          });
          return;
        }
        const data = await upstream.json().catch(() => null);
        const rawContent = extractChatContent(data);
        const rawReasoning = extractChatReasoning(data);
        const content = rawContent || rawReasoning;
        if (!content) {
          json(res, 502, {
            ok: false,
            code: 'empty_response',
            message: 'Provider returned an empty response',
          });
          return;
        }
        json(res, 200, {
          ok: true,
          content,
          ...(rawContent && rawReasoning ? { reasoning: rawReasoning } : {}),
          model: typeof data?.model === 'string' && data.model ? data.model : requestedModel,
          usage: data?.usage ?? null,
        });
      } catch (err) {
        const isTimeout = err && (err.name === 'TimeoutError' || err.name === 'AbortError');
        json(res, 502, {
          ok: false,
          code: isTimeout ? 'timeout' : 'unreachable',
          message: isTimeout ? 'AI provider request timed out' : sanitizeAiErrorText(err?.message || 'Could not reach AI provider'),
        });
      }
    });
    return true;
  }

  return false;
}

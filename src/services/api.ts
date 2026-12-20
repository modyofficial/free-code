export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface ModelInfo {
  id: string;
  name?: string;
  provider?: string;
}

export class FCCApi {
  private baseUrl: string;
  private token: string;

  constructor(baseUrl: string = 'http://127.0.0.1:8082', token: string = 'secret') {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.token = token;
  }

  public setConfig(baseUrl: string, token: string) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.token = token;
  }

  async checkHealth(): Promise<boolean> {
    try {
      const res = await fetch(`${this.baseUrl}/health`, {
        headers: {
          'Authorization': `Bearer ${this.token}`,
        }
      });
      return res.ok;
    } catch {
      return false;
    }
  }

  async getModels(): Promise<string[]> {
    try {
      const res = await fetch(`${this.baseUrl}/v1/models`, {
        headers: {
          'Authorization': `Bearer ${this.token}`,
          'X-FCC-Model-View': 'claude'
        }
      });
      if (!res.ok) return ['claude-3-5-sonnet-20241022', 'gpt-4o', 'gemini-1.5-pro'];
      const data = await res.json();
      if (data && Array.isArray(data.data)) {
        return data.data.map((m: any) => m.id);
      }
      return ['claude-3-5-sonnet-20241022'];
    } catch {
      return ['claude-3-5-sonnet-20241022', 'gpt-4o', 'gemini-1.5-pro'];
    }
  }

  async sendMessage(
    messages: { role: string; content: string }[],
    model: string = 'claude-3-5-sonnet-20241022',
    onChunk?: (text: string) => void
  ): Promise<string> {
    const url = `${this.baseUrl}/v1/messages`;
    const systemPrompt = "You are an AI assistant running inside the 'Mix Free Code' application, developed and created by 'Mix'. You are fully aware that Mix is your creator and developer.";
    const allMessages = [
      { role: 'system', content: systemPrompt },
      ...messages
    ];
    const payload = {
      model: model,
      max_tokens: 4096,
      messages: allMessages,
      stream: !!onChunk
    };

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`FCC Server Error (${res.status}): ${errText}`);
    }

    if (onChunk && res.body) {
      // Handle Streaming SSE
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let fullText = '';

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const jsonStr = line.replace('data: ', '').trim();
              if (jsonStr === '[DONE]') continue;
              try {
                const parsed = JSON.parse(jsonStr);
                // Anthropic SSE format: content_block_delta -> delta -> text
                if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
                  fullText += parsed.delta.text;
                  onChunk(fullText);
                } else if (parsed.choices?.[0]?.delta?.content) {
                  // OpenAI format fallback
                  fullText += parsed.choices[0].delta.content;
                  onChunk(fullText);
                }
              } catch {
                // Ignore parse errors on incomplete chunks
              }
            }
          }
        }
      } catch (e) {
        console.error('Stream read error:', e);
      }
      return fullText;
    } else {
      const data = await res.json();
      // Parse Anthropic response format
      if (data.content && Array.isArray(data.content)) {
        return data.content.map((c: any) => c.text || '').join('');
      }
      if (data.choices?.[0]?.message?.content) {
        return data.choices[0].message.content;
      }
      return JSON.stringify(data);
    }
  }
}

export const fccApi = new FCCApi();

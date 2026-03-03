const TUTORIALS = [
  // ─── Tutorial 1: Your First Agent ────────────────────────────────────
  {
    id: 'first-agent',
    number: 1,
    title: 'Your First Agent',
    subtitle: 'Install, create, and run an AI agent in minutes',
    description: 'Set up the Microsoft Agent Framework and build a working AI agent from scratch in under 5 minutes.',
    difficulty: 'beginner',
    estimatedMinutes: 5,
    icon: '🤖',
    tags: ['Agent', 'pip install', 'client.run()', 'Instructions'],
    steps: [
      {
        title: 'Install the Framework',
        subtitle: 'One command to get started',
        explanationHtml: `<h3>Getting Started</h3><p>The Microsoft Agent Framework is installed via <strong>pip</strong>. The package name is <code>microsoft-agents</code> and it pulls in everything you need — the core runtime, model connectors, and tool infrastructure.</p><p>You'll also need an API key from a supported provider (Azure OpenAI, OpenAI, Anthropic, etc.).</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Python 3.10+</strong><br>The framework requires Python 3.10 or later. We recommend using a virtual environment to keep dependencies clean.</div></div>`,
        codeFilename: 'terminal',
        codeHtml: `<span class="cm"># Create a virtual environment</span>
<span class="fn">python</span> -m venv .venv
<span class="fn">source</span> .venv/bin/activate  <span class="cm"># Windows: .venv\\\\Scripts\\\\activate</span>

<span class="cm"># Install the framework</span>
<span class="fn">pip</span> install microsoft-agents

<span class="cm"># Set your API key</span>
<span class="fn">export</span> OPENAI_API_KEY=<span class="str">"sk-..."</span>`,
        output: [
          { text: '$ pip install microsoft-agents', cls: 'prompt' },
          { text: 'Collecting microsoft-agents', cls: 'muted', delay: 200 },
          { text: '  Downloading microsoft_agents-1.0.0-py3-none-any.whl (256 kB)', cls: 'muted', delay: 300 },
          { text: 'Installing collected packages: microsoft-agents', cls: 'muted', delay: 200 },
          { text: 'Successfully installed microsoft-agents-1.0.0', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '$ python -c "import agents; print(agents.__version__)"', cls: 'prompt', delay: 200 },
          { text: '1.0.0', cls: 'success', delay: 150 },
        ],
        annotationsHtml: `<h3>What Just Happened</h3><div class="annotation"><strong>microsoft-agents</strong> — the package installs the <code>agents</code> Python module. All imports use <code>from agents import ...</code>.</div><div class="annotation"><strong>API key</strong> — the framework auto-detects your provider from the environment variable. <code>OPENAI_API_KEY</code> for OpenAI, <code>AZURE_OPENAI_API_KEY</code> for Azure, <code>ANTHROPIC_API_KEY</code> for Anthropic.</div>`,
      },
      {
        title: 'Create Your First Agent',
        subtitle: 'Three lines of code to a working agent',
        explanationHtml: `<h3>The Agent Class</h3><p>An <code>Agent</code> is the core building block. You give it a <strong>name</strong> and <strong>instructions</strong> (a system prompt), and it handles everything else — model selection, message formatting, and response parsing.</p><p>Think of instructions as the agent's <em>personality and expertise</em>.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Sensible defaults</strong><br>Without specifying a model, the agent uses <code>gpt-4o</code>. You can override this with the <code>model</code> parameter.</div></div>`,
        codeFilename: 'hello_agent.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent

agent = <span class="type">Agent</span>(
    name=<span class="str">"Haiku Writer"</span>,
    instructions=<span class="str">"You are a poet who writes haiku. Always respond with exactly one haiku (5-7-5 syllable pattern)."</span>,
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"Write a haiku about coding"</span>))
print(result)`,
        output: [
          { text: '$ python hello_agent.py', cls: 'prompt' },
          { text: '[Agent: Haiku Writer] Processing...', cls: 'muted', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Lines of logic flow', cls: 'info', delay: 400 },
          { text: 'Bugs hide in the smallest change', cls: 'info', delay: 200 },
          { text: 'Tests bring the truth out', cls: 'info', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Agent(name, instructions)</strong> — the two required parameters. The name is for logging; instructions define the agent's behavior.</div><div class="annotation"><strong>agent.run()</strong> — sends a message and returns the response. It's async, so we wrap it with <code>asyncio.run()</code>.</div><div class="annotation"><strong>Result</strong> — the return value is a <code>RunResult</code> object. When printed, it shows the agent's text response.</div>`,
      },
      {
        title: 'Use the Client Pattern',
        subtitle: 'Run agents through the Client for more control',
        explanationHtml: `<h3>The Client Object</h3><p>For production code, use the <code>Client</code> class. It provides <strong>session management</strong>, <strong>tracing</strong>, and <strong>configuration</strong> in one place.</p><p>The <code>client.run()</code> method is the recommended way to execute agents — it handles retries, telemetry, and error wrapping automatically.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>client.as_agent()</strong><br>You can wrap a raw client call as an agent using <code>client.as_agent()</code>, useful for composing with other agents later.</div></div>`,
        codeFilename: 'client_pattern.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, Client

client = <span class="type">Client</span>()

agent = <span class="type">Agent</span>(
    name=<span class="str">"Assistant"</span>,
    instructions=<span class="str">"You are a helpful coding assistant."</span>,
    model=<span class="str">"gpt-4o"</span>,
)

<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    result = <span class="kw">await</span> client.<span class="fn">run</span>(
        agent=agent,
        messages=[<span class="str">"Explain async/await in 2 sentences"</span>],
    )
    print(result.output)
    print(<span class="str">f"Tokens used: {result.usage.total_tokens}"</span>)

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python client_pattern.py', cls: 'prompt' },
          { text: '[Client] Running agent "Assistant"...', cls: 'muted', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'async/await lets you write non-blocking code that pauses', cls: 'info', delay: 300, noBreak: true },
          { text: ' at await points without freezing the whole program. The event', cls: 'info', delay: 100, append: true, noBreak: true },
          { text: ' loop handles switching between tasks efficiently.', cls: 'info', delay: 100, append: true },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Tokens used: 127', cls: 'success', delay: 150 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Client()</strong> — the entry point for managed agent execution. Handles configuration, tracing, and lifecycle.</div><div class="annotation"><strong>client.run()</strong> — takes an agent and messages. Returns a <code>RunResult</code> with <code>.output</code>, <code>.usage</code>, and metadata.</div><div class="annotation"><strong>model="gpt-4o"</strong> — explicitly set the model. Supports all providers: <code>gpt-4o</code>, <code>claude-3-opus</code>, <code>ollama/llama3</code>, etc.</div>`,
      },
      {
        title: 'Multi-Provider Support',
        subtitle: 'Switch between OpenAI, Azure, Anthropic, and more',
        explanationHtml: `<h3>11+ Model Providers</h3><p>The framework supports <strong>all major LLM providers</strong> through a unified interface. Switch models by changing a single string — no code changes needed.</p><p>Supported: Azure OpenAI, OpenAI, Anthropic, Ollama, GitHub Copilot, Foundry, and Amazon Bedrock.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Same code, any model</strong><br>Tools, middleware, and workflows work identically regardless of which provider you choose. Write once, run anywhere.</div></div>`,
        codeFilename: 'multi_provider.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent

<span class="cm"># OpenAI</span>
gpt_agent = <span class="type">Agent</span>(name=<span class="str">"GPT"</span>, model=<span class="str">"gpt-4o"</span>, instructions=<span class="str">"Respond concisely."</span>)

<span class="cm"># Anthropic</span>
claude_agent = <span class="type">Agent</span>(name=<span class="str">"Claude"</span>, model=<span class="str">"claude-3-opus"</span>, instructions=<span class="str">"Respond concisely."</span>)

<span class="cm"># Local via Ollama</span>
local_agent = <span class="type">Agent</span>(name=<span class="str">"Local"</span>, model=<span class="str">"ollama/llama3"</span>, instructions=<span class="str">"Respond concisely."</span>)

<span class="cm"># All three share the same interface</span>
<span class="kw">import</span> asyncio
<span class="kw">for</span> agent <span class="kw">in</span> [gpt_agent, claude_agent, local_agent]:
    result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"What is 2+2?"</span>))
    print(<span class="str">f"[{agent.name}] {result}"</span>)`,
        output: [
          { text: '$ python multi_provider.py', cls: 'prompt' },
          { text: '[GPT] 2 + 2 = 4', cls: 'info', delay: 400 },
          { text: '[Claude] The answer is 4.', cls: 'info', delay: 400 },
          { text: '[Local] 2+2 equals 4.', cls: 'info', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '✓ All 3 providers returned correct results', cls: 'success', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>model string</strong> — the provider is detected from the model name. <code>gpt-*</code> → OpenAI, <code>claude-*</code> → Anthropic, <code>ollama/*</code> → local Ollama.</div><div class="annotation"><strong>Unified interface</strong> — <code>agent.run()</code> works identically across all providers.</div><div class="annotation"><strong>Zero lock-in</strong> — swap providers by changing one string. Your entire agent architecture stays the same.</div>`,
      },
    ],
  },

  // ─── Tutorial 2: Smart Assistant with Tools ──────────────────────────
  {
    id: 'tools',
    number: 2,
    title: 'Smart Assistant with Tools',
    subtitle: 'Give your agent real capabilities with function tools',
    description: 'Create custom tools with @function_tool, add human-in-the-loop approval, and build agents that can take real actions.',
    difficulty: 'beginner',
    estimatedMinutes: 8,
    icon: '🔧',
    tags: ['@function_tool', 'approval_mode', 'Tool Composition', 'Type Safety'],
    steps: [
      {
        title: 'Your First Tool',
        subtitle: 'The @function_tool decorator',
        explanationHtml: `<h3>Extending Agent Capabilities</h3><p>By default, an agent can only generate text. <strong>Tools</strong> let it take <em>actions</em> — call APIs, query databases, or interact with the real world.</p><p>The <code>@function_tool</code> decorator turns any Python function into a tool. Type hints become the parameter schema automatically.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Automatic schema</strong><br>The framework reads your function's type hints and docstring to generate the tool schema. The LLM sees this schema and knows how to call your function.</div></div>`,
        codeFilename: 'first_tool.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">get_weather</span>(city: <span class="type">str</span>, unit: <span class="type">str</span> = <span class="str">"fahrenheit"</span>) -> <span class="type">str</span>:
    <span class="str">"""Get the current weather for a city."""</span>
    <span class="kw">return</span> <span class="str">f"72°F and sunny in {city}"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"WeatherBot"</span>,
    instructions=<span class="str">"Help users check the weather."</span>,
    tools=[get_weather],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"What's the weather like in Paris?"</span>))
print(result)`,
        output: [
          { text: '$ python first_tool.py', cls: 'prompt' },
          { text: '[WeatherBot] Thinking...', cls: 'muted', delay: 300 },
          { text: '[WeatherBot] → Calling get_weather(city="Paris")', cls: 'info', delay: 400 },
          { text: '[WeatherBot] ← "72°F and sunny in Paris"', cls: 'success', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'The weather in Paris is currently 72°F and sunny ☀️', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>@function_tool</strong> — decorator that registers the function as a tool. The function name becomes the tool name.</div><div class="annotation"><strong>Type hints</strong> — <code>city: str</code> tells the LLM this parameter is a string. Default values make parameters optional.</div><div class="annotation"><strong>Docstring</strong> — becomes the tool description the LLM sees when deciding which tool to call.</div>`,
      },
      {
        title: 'Multiple Tools',
        subtitle: 'Give your agent a toolkit of capabilities',
        explanationHtml: `<h3>Building a Toolkit</h3><p>Agents can have <strong>multiple tools</strong>. The LLM decides which tool(s) to call based on the user's request — it might call one, several, or none.</p><p>Each tool should do <strong>one thing well</strong>. The agent handles orchestration.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Tool selection is automatic</strong><br>You don't write routing logic. The LLM reads the tool descriptions and picks the right one.</div></div>`,
        codeFilename: 'multi_tools.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">calculate</span>(expression: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="str">"""Evaluate a math expression safely."""</span>
    <span class="kw">return</span> <span class="type">str</span>(<span class="fn">eval</span>(expression))

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">get_stock_price</span>(symbol: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="str">"""Get the current stock price for a ticker symbol."""</span>
    prices = {<span class="str">"MSFT"</span>: <span class="num">425.50</span>, <span class="str">"AAPL"</span>: <span class="num">189.25</span>}
    <span class="kw">return</span> <span class="str">f"\${prices.get(symbol, 0):.2f}"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"SmartAssistant"</span>,
    instructions=<span class="str">"Help users with math and stocks."</span>,
    tools=[calculate, get_stock_price],
)`,
        output: [
          { text: '$ python multi_tools.py', cls: 'prompt' },
          { text: '> "What is MSFT stock price times 100 shares?"', cls: 'muted', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[SmartAssistant] → get_stock_price(symbol="MSFT")', cls: 'info', delay: 300 },
          { text: '[SmartAssistant] ← "$425.50"', cls: 'success', delay: 200 },
          { text: '[SmartAssistant] → calculate(expression="425.50 * 100")', cls: 'info', delay: 300 },
          { text: '[SmartAssistant] ← "42550.0"', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'MSFT is currently $425.50/share. 100 shares = $42,550.00', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Multi-tool chaining</strong> — the agent called two tools sequentially, using the first result as input for the second.</div><div class="annotation"><strong>tools=[...]</strong> — pass a list of decorated functions. Each becomes available to the agent.</div><div class="annotation"><strong>Docstrings matter</strong> — they tell the LLM what each tool does and when to use it.</div>`,
      },
      {
        title: 'Human-in-the-Loop',
        subtitle: 'Require approval before executing sensitive actions',
        explanationHtml: `<h3>Approval Mode</h3><p>Some tools have side effects — sending emails, deleting files, making purchases. The <code>approval_mode</code> setting requires <strong>human approval</strong> before any tool executes.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Safety by default</strong><br>In production, always enable approval for tools that modify data or cost money.</div></div>`,
        codeFilename: 'approval_mode.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">send_email</span>(to: <span class="type">str</span>, subject: <span class="type">str</span>, body: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="str">"""Send an email to a recipient."""</span>
    <span class="kw">return</span> <span class="str">f"Email sent to {to}"</span>

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">delete_file</span>(path: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="str">"""Delete a file from the filesystem."""</span>
    <span class="kw">return</span> <span class="str">f"Deleted {path}"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"FileManager"</span>,
    instructions=<span class="str">"Manage files and send notifications."</span>,
    tools=[send_email, delete_file],
    approval_mode=<span class="str">"tool_call"</span>,
)`,
        output: [
          { text: '$ python approval_mode.py', cls: 'prompt' },
          { text: '> "Delete temp.log and email admin@co.com about it"', cls: 'muted', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[FileManager] Wants to call: delete_file(path="temp.log")', cls: 'warn', delay: 400 },
          { text: '  ⚠️  Approve? [y/n]: y', cls: 'warn', delay: 600 },
          { text: '[FileManager] ✓ delete_file executed', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[FileManager] Wants to call: send_email(to="admin@co.com", ...)', cls: 'warn', delay: 300 },
          { text: '  ⚠️  Approve? [y/n]: y', cls: 'warn', delay: 600 },
          { text: '[FileManager] ✓ send_email executed', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Done! Deleted temp.log and notified admin@co.com.', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>approval_mode="tool_call"</strong> — every tool invocation requires human approval before executing.</div><div class="annotation"><strong>Approval UI</strong> — in a terminal, it's a y/n prompt. In production, wire to Slack, email, or admin dashboard.</div><div class="annotation"><strong>Granular control</strong> — you see exactly what the agent wants to do before it happens.</div>`,
      },
      {
        title: 'Typed Tool Results',
        subtitle: 'Return structured data from tools',
        explanationHtml: `<h3>Beyond Strings</h3><p>Tools can return <strong>structured data</strong> using Pydantic models. The agent receives typed data it can reason about more precisely.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Type safety end-to-end</strong><br>Type hints define input schema. Pydantic return type defines output schema. The framework validates both.</div></div>`,
        codeFilename: 'typed_tools.py',
        codeHtml: `<span class="kw">from</span> pydantic <span class="kw">import</span> BaseModel
<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool

<span class="kw">class</span> <span class="type">WeatherData</span>(<span class="type">BaseModel</span>):
    city: <span class="type">str</span>
    temp_f: <span class="type">float</span>
    condition: <span class="type">str</span>
    humidity: <span class="type">int</span>

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">get_weather</span>(city: <span class="type">str</span>) -> <span class="type">WeatherData</span>:
    <span class="str">"""Get detailed weather for a city."""</span>
    <span class="kw">return</span> <span class="type">WeatherData</span>(
        city=city, temp_f=<span class="num">72.5</span>,
        condition=<span class="str">"sunny"</span>, humidity=<span class="num">45</span>,
    )

agent = <span class="type">Agent</span>(
    name=<span class="str">"WeatherPro"</span>,
    instructions=<span class="str">"Provide detailed weather reports."</span>,
    tools=[get_weather],
)`,
        output: [
          { text: '$ python typed_tools.py', cls: 'prompt' },
          { text: '[WeatherPro] → get_weather(city="Seattle")', cls: 'info', delay: 300 },
          { text: '[WeatherPro] ← WeatherData(city="Seattle", temp_f=72.5, ...)', cls: 'success', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Seattle Weather Report:', cls: 'info', delay: 200 },
          { text: '  🌡️ Temperature: 72.5°F', cls: 'info', delay: 100 },
          { text: '  ☀️ Condition: Sunny', cls: 'info', delay: 100 },
          { text: '  💧 Humidity: 45%', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Pydantic return type</strong> — <code>-> WeatherData</code> tells the framework this tool returns structured data.</div><div class="annotation"><strong>Validation</strong> — if the tool returns data that doesn't match the schema, you get a clear validation error.</div><div class="annotation"><strong>Agent reasoning</strong> — the agent receives typed fields and can format them intelligently for the user.</div>`,
      },
    ],
  },

  // ─── Tutorial 3: Conversational Agent ────────────────────────────────
  {
    id: 'conversational',
    number: 3,
    title: 'Conversational Agent',
    subtitle: 'Sessions, streaming, and memory',
    description: 'Build agents that remember context across turns, stream responses in real-time, and adapt using context providers.',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: '💬',
    tags: ['AgentSession', 'Streaming', 'ContextProvider', 'Memory'],
    steps: [
      {
        title: 'Agent Sessions',
        subtitle: 'Maintain conversation history across turns',
        explanationHtml: `<h3>Stateful Conversations</h3><p>A bare <code>agent.run()</code> is stateless. <code>AgentSession</code> wraps the agent with <strong>conversation memory</strong>, automatically passing previous messages to each new turn.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Automatic history</strong><br>The session stores all messages and includes them in every subsequent request. The LLM sees the full conversation.</div></div>`,
        codeFilename: 'sessions.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, AgentSession

agent = <span class="type">Agent</span>(
    name=<span class="str">"Tutor"</span>,
    instructions=<span class="str">"You are a patient coding tutor. Build on previous explanations."</span>,
)

session = <span class="type">AgentSession</span>(agent)

<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    r1 = <span class="kw">await</span> session.<span class="fn">run</span>(<span class="str">"What is a variable?"</span>)
    print(<span class="str">f"Turn 1: {r1}"</span>)

    r2 = <span class="kw">await</span> session.<span class="fn">run</span>(<span class="str">"Give me an example"</span>)
    print(<span class="str">f"Turn 2: {r2}"</span>)

    r3 = <span class="kw">await</span> session.<span class="fn">run</span>(<span class="str">"Now explain types"</span>)
    print(<span class="str">f"Turn 3: {r3}"</span>)

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python sessions.py', cls: 'prompt' },
          { text: 'Turn 1: A variable is a named container that stores data...', cls: 'info', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: "Turn 2: Here's an example: x = 42. Now x holds the integer 42...", cls: 'info', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Turn 3: Building on our x = 42 example, x has type "int"...', cls: 'info', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '✓ Agent remembered context across 3 turns', cls: 'success', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>AgentSession(agent)</strong> — wraps an agent with conversation state.</div><div class="annotation"><strong>Context carryover</strong> — Turn 3 references "x = 42" from Turn 2 without being told to.</div><div class="annotation"><strong>No manual history</strong> — the session handles message management internally.</div>`,
      },
      {
        title: 'Streaming Responses',
        subtitle: 'Display agent output as it generates',
        explanationHtml: `<h3>Real-Time Output</h3><p><strong>Streaming</strong> shows text as the model generates it. The <code>run_stream()</code> method yields chunks you can display immediately.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Streaming + Tools</strong><br>When the agent calls a tool, the stream pauses, the tool executes, and streaming resumes transparently.</div></div>`,
        codeFilename: 'streaming.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent

agent = <span class="type">Agent</span>(name=<span class="str">"Storyteller"</span>, instructions=<span class="str">"Tell creative short stories."</span>)

<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    stream = agent.<span class="fn">run_stream</span>(<span class="str">"Tell a 3-sentence story about a robot"</span>)
    <span class="kw">async</span> <span class="kw">for</span> chunk <span class="kw">in</span> stream:
        <span class="kw">if</span> chunk.type == <span class="str">"text_delta"</span>:
            print(chunk.text, end=<span class="str">""</span>, flush=<span class="type">True</span>)
    print()

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python streaming.py', cls: 'prompt' },
          { text: 'A ', cls: 'info', delay: 100, noBreak: true },
          { text: 'small ', cls: 'info', delay: 80, append: true, noBreak: true },
          { text: 'robot ', cls: 'info', delay: 80, append: true, noBreak: true },
          { text: 'named ', cls: 'info', delay: 80, append: true, noBreak: true },
          { text: 'Bolt ', cls: 'info', delay: 80, append: true, noBreak: true },
          { text: 'woke up in an empty lab, ', cls: 'info', delay: 120, append: true, noBreak: true },
          { text: 'its sensors detecting sunrise for the first time.', cls: 'info', delay: 150, append: true },
          { text: 'It rolled to the window and watched the colors spread,', cls: 'info', delay: 200, noBreak: true },
          { text: ' recording each shade in its memory banks.', cls: 'info', delay: 150, append: true },
          { text: '"Beautiful," it whispered — its first word.', cls: 'info', delay: 250 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>run_stream()</strong> — returns an async iterator of chunks with <code>.type</code> and <code>.text</code>.</div><div class="annotation"><strong>text_delta</strong> — the most common chunk type containing a piece of the response text.</div><div class="annotation"><strong>end="" flush=True</strong> — print without newlines for seamless streaming.</div>`,
      },
      {
        title: 'Context Providers',
        subtitle: 'Inject dynamic context into every agent call',
        explanationHtml: `<h3>Dynamic Context</h3><p><code>BaseContextProvider</code> injects <strong>dynamic information</strong> into the agent's context on every turn — current user profile, time of day, or data from a database.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Separation of concerns</strong><br>Instructions define personality. Context providers supply data. Keep them separate for clean, reusable agents.</div></div>`,
        codeFilename: 'context_providers.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, BaseContextProvider
<span class="kw">from</span> datetime <span class="kw">import</span> datetime

<span class="kw">class</span> <span class="type">TimeContextProvider</span>(<span class="type">BaseContextProvider</span>):
    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">get_context</span>(self) -> <span class="type">str</span>:
        now = datetime.<span class="fn">now</span>()
        <span class="kw">return</span> <span class="str">f"Current time: {now.strftime('%I:%M %p')}, {now.strftime('%A')}"</span>

<span class="kw">class</span> <span class="type">UserContextProvider</span>(<span class="type">BaseContextProvider</span>):
    <span class="kw">def</span> <span class="fn">__init__</span>(self, user_name, tier):
        self.user_name = user_name
        self.tier = tier

    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">get_context</span>(self) -> <span class="type">str</span>:
        <span class="kw">return</span> <span class="str">f"User: {self.user_name} (Tier: {self.tier})"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"PersonalAssistant"</span>,
    instructions=<span class="str">"Greet by name. Adjust tone for tier."</span>,
    context_providers=[
        <span class="type">TimeContextProvider</span>(),
        <span class="type">UserContextProvider</span>(<span class="str">"Alice"</span>, <span class="str">"premium"</span>),
    ],
)`,
        output: [
          { text: '$ python context_providers.py', cls: 'prompt' },
          { text: '[ContextProviders] Injecting 2 context blocks...', cls: 'muted', delay: 200 },
          { text: '  → TimeContextProvider: "Current time: 2:30 PM, Monday"', cls: 'muted', delay: 150 },
          { text: '  → UserContextProvider: "User: Alice (Tier: premium)"', cls: 'muted', delay: 150 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '> "Hello!"', cls: 'muted', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Good afternoon, Alice! As a premium member, you have', cls: 'info', delay: 300, noBreak: true },
          { text: ' priority support today. How can I help?', cls: 'info', delay: 150, append: true },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>BaseContextProvider</strong> — subclass and override <code>get_context()</code>. Returns a string injected into the system prompt.</div><div class="annotation"><strong>Multiple providers</strong> — pass a list. Each provider's context is appended before the LLM call.</div><div class="annotation"><strong>Dynamic</strong> — <code>TimeContextProvider</code> returns the <em>current</em> time on every call.</div>`,
      },
      {
        title: 'Persistent Memory',
        subtitle: 'Remember information across conversations',
        explanationHtml: `<h3>Long-Term Memory</h3><p>For <strong>cross-conversation memory</strong>, combine sessions with a persistent store. Save key facts and load them via a context provider.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Memory architecture</strong><br>Short-term: AgentSession (within conversation). Long-term: Database + ContextProvider (across conversations).</div></div>`,
        codeFilename: 'persistent_memory.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, BaseContextProvider, function_tool
<span class="kw">import</span> json

<span class="kw">class</span> <span class="type">MemoryStore</span>:
    <span class="kw">def</span> <span class="fn">__init__</span>(self, path=<span class="str">"memory.json"</span>):
        self.path = path
        self.facts = self.<span class="fn">_load</span>()

    <span class="kw">def</span> <span class="fn">_load</span>(self):
        <span class="kw">try</span>: <span class="kw">return</span> json.<span class="fn">load</span>(<span class="fn">open</span>(self.path))
        <span class="kw">except</span>: <span class="kw">return</span> []

    <span class="kw">def</span> <span class="fn">save_fact</span>(self, fact):
        self.facts.<span class="fn">append</span>(fact)
        json.<span class="fn">dump</span>(self.facts, <span class="fn">open</span>(self.path, <span class="str">"w"</span>))

memory = <span class="type">MemoryStore</span>()

<span class="kw">class</span> <span class="type">MemoryProvider</span>(<span class="type">BaseContextProvider</span>):
    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">get_context</span>(self) -> <span class="type">str</span>:
        <span class="kw">if</span> <span class="kw">not</span> memory.facts: <span class="kw">return</span> <span class="str">""</span>
        <span class="kw">return</span> <span class="str">"Known facts:\\n"</span> + <span class="str">"\\n"</span>.<span class="fn">join</span>(memory.facts)

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">remember</span>(fact: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="str">"""Save an important fact to long-term memory."""</span>
    memory.<span class="fn">save_fact</span>(fact)
    <span class="kw">return</span> <span class="str">f"Remembered: {fact}"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"MemoryBot"</span>,
    instructions=<span class="str">"Remember important facts using the remember tool."</span>,
    tools=[remember],
    context_providers=[<span class="type">MemoryProvider</span>()],
)`,
        output: [
          { text: '$ python persistent_memory.py', cls: 'prompt' },
          { text: '--- Session 1 ---', cls: 'muted', delay: 200 },
          { text: '> "My favorite color is blue"', cls: 'muted', delay: 200 },
          { text: '[MemoryBot] → remember("User\'s favorite color is blue")', cls: 'info', delay: 300 },
          { text: '[MemoryBot] ✓ Saved to memory', cls: 'success', delay: 200 },
          { text: "Got it! I'll remember that your favorite color is blue.", cls: 'info', delay: 300 },
          { text: '', cls: 'muted', delay: 300 },
          { text: '--- Session 2 (new session, same memory) ---', cls: 'muted', delay: 300 },
          { text: '[MemoryProvider] Loading 1 saved fact...', cls: 'muted', delay: 200 },
          { text: '> "What\'s my favorite color?"', cls: 'muted', delay: 200 },
          { text: 'Your favorite color is blue! 💙', cls: 'info', delay: 400 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>MemoryStore</strong> — simple JSON file store. In production, use a real database.</div><div class="annotation"><strong>remember tool</strong> — the agent decides what's worth saving and calls this tool.</div><div class="annotation"><strong>MemoryProvider</strong> — loads saved facts into context on every new session.</div>`,
      },
    ],
  },

  // ─── Tutorial 4: RAG Agent ───────────────────────────────────────────
  {
    id: 'rag-agent',
    number: 4,
    title: 'RAG Agent',
    subtitle: 'Search files, run code, and browse the web',
    description: 'Build an agent with retrieval-augmented generation using FileSearchTool, CodeInterpreterTool, and WebSearchTool.',
    difficulty: 'intermediate',
    estimatedMinutes: 12,
    icon: '📚',
    tags: ['FileSearchTool', 'CodeInterpreter', 'WebSearchTool', 'RAG'],
    steps: [
      {
        title: 'File Search Tool',
        subtitle: 'Semantic search over your documents',
        explanationHtml: `<h3>Knowledge Retrieval</h3><p><code>FileSearchTool</code> creates a <strong>vector store</strong> from your documents and lets the agent search them semantically. Upload PDFs, markdown, or code — the tool handles chunking, embedding, and retrieval.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>RAG = Retrieval-Augmented Generation</strong><br>Instead of cramming everything into the prompt, RAG retrieves only relevant chunks. Works with documents of any size.</div></div>`,
        codeFilename: 'file_search.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.tools <span class="kw">import</span> FileSearchTool

file_search = <span class="type">FileSearchTool</span>(
    files=[<span class="str">"docs/api-reference.md"</span>, <span class="str">"docs/getting-started.md"</span>],
    max_results=<span class="num">5</span>,
)

agent = <span class="type">Agent</span>(
    name=<span class="str">"DocsBot"</span>,
    instructions=<span class="str">"Answer questions using the provided documentation. Cite your sources."</span>,
    tools=[file_search],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"How do I authenticate with the API?"</span>))
print(result)`,
        output: [
          { text: '$ python file_search.py', cls: 'prompt' },
          { text: '[FileSearchTool] Indexing 2 documents...', cls: 'muted', delay: 300 },
          { text: '  → api-reference.md (245 chunks)', cls: 'muted', delay: 200 },
          { text: '  → getting-started.md (82 chunks)', cls: 'muted', delay: 200 },
          { text: '[FileSearchTool] ✓ Vector store ready', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[DocsBot] → file_search("API authentication")', cls: 'info', delay: 300 },
          { text: '[FileSearchTool] Found 3 relevant chunks (score: 0.89-0.94)', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'According to the API Reference:', cls: 'info', delay: 300 },
          { text: 'Authentication uses Bearer tokens. Include your API key', cls: 'info', delay: 100, noBreak: true },
          { text: ' in the Authorization header: Bearer sk-...', cls: 'info', delay: 100, append: true },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>FileSearchTool</strong> — pass file paths. The tool chunks, embeds, and indexes them automatically.</div><div class="annotation"><strong>max_results=5</strong> — limits relevant chunks per search. More results = more context but higher token usage.</div><div class="annotation"><strong>Semantic search</strong> — "API authentication" matches chunks about auth even without those exact words.</div>`,
      },
      {
        title: 'Vector Store',
        subtitle: 'Pre-built indexes for faster startup',
        explanationHtml: `<h3>Persistent Vector Stores</h3><p>A <strong>persistent vector store</strong> indexes once and reuses embeddings, making subsequent startups instant.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Incremental updates</strong><br>Add new documents without re-indexing everything. The store handles deduplication.</div></div>`,
        codeFilename: 'vector_store.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.tools <span class="kw">import</span> FileSearchTool, VectorStore

store = <span class="type">VectorStore</span>.<span class="fn">create</span>(
    name=<span class="str">"product-docs"</span>,
    files=[<span class="str">"docs/api-reference.md"</span>, <span class="str">"docs/tutorials/*.md"</span>, <span class="str">"docs/changelog.md"</span>],
)
print(<span class="str">f"Store ID: {store.id}"</span>)

<span class="cm"># Reuse on subsequent runs — no re-indexing!</span>
file_search = <span class="type">FileSearchTool</span>(vector_store_id=store.id)

agent = <span class="type">Agent</span>(
    name=<span class="str">"DocExpert"</span>,
    instructions=<span class="str">"Answer questions from the product docs."</span>,
    tools=[file_search],
)`,
        output: [
          { text: '$ python vector_store.py', cls: 'prompt' },
          { text: '[VectorStore] Creating "product-docs"...', cls: 'muted', delay: 300 },
          { text: '  Indexing api-reference.md... ✓ (245 chunks)', cls: 'muted', delay: 400 },
          { text: '  Indexing tutorials/*.md...   ✓ (890 chunks)', cls: 'muted', delay: 600 },
          { text: '  Indexing changelog.md...     ✓ (156 chunks)', cls: 'muted', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Store ID: vs_abc123def456', cls: 'success', delay: 200 },
          { text: '✓ 1,291 total chunks indexed', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[Next run] Loading store vs_abc123def456... instant ✓', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>VectorStore.create()</strong> — creates a persistent store with a name and indexes all files.</div><div class="annotation"><strong>store.id</strong> — unique identifier. Pass to <code>FileSearchTool</code> on subsequent runs for instant startup.</div><div class="annotation"><strong>Glob patterns</strong> — <code>"docs/tutorials/*.md"</code> matches all markdown files in the folder.</div>`,
      },
      {
        title: 'Code Interpreter',
        subtitle: 'Let your agent write and execute Python',
        explanationHtml: `<h3>Executable Intelligence</h3><p><code>CodeInterpreterTool</code> gives your agent a <strong>sandboxed Python environment</strong>. It can write code, execute it, and use the results.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Sandboxed execution</strong><br>Code runs in an isolated container with pandas, numpy, matplotlib pre-installed. Can't access your system.</div></div>`,
        codeFilename: 'code_interpreter.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.tools <span class="kw">import</span> CodeInterpreterTool

agent = <span class="type">Agent</span>(
    name=<span class="str">"DataAnalyst"</span>,
    instructions=<span class="str">"Analyze data by writing Python code. Show your work."</span>,
    tools=[<span class="type">CodeInterpreterTool</span>()],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(
    <span class="str">"Calculate the first 10 Fibonacci numbers and their sum"</span>
))
print(result)`,
        output: [
          { text: '$ python code_interpreter.py', cls: 'prompt' },
          { text: '[DataAnalyst] Writing Python code...', cls: 'muted', delay: 300 },
          { text: '[CodeInterpreter] Executing:', cls: 'info', delay: 300 },
          { text: '  fib = [0, 1]', cls: 'muted', delay: 100 },
          { text: '  for i in range(8):', cls: 'muted', delay: 80 },
          { text: '      fib.append(fib[-1] + fib[-2])', cls: 'muted', delay: 80 },
          { text: '  print(fib, sum(fib))', cls: 'muted', delay: 80 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[CodeInterpreter] ✓ [0, 1, 1, 2, 3, 5, 8, 13, 21, 34] sum=88', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'The first 10 Fibonacci numbers are: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34', cls: 'info', delay: 200 },
          { text: 'Their sum is 88.', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>CodeInterpreterTool()</strong> — no config needed. Provides a sandboxed Python environment.</div><div class="annotation"><strong>Agent writes code</strong> — the LLM generates Python, the tool executes it, and returns the output.</div><div class="annotation"><strong>Verified results</strong> — answers come from actual execution, not hallucinated calculations.</div>`,
      },
      {
        title: 'Combined RAG Pipeline',
        subtitle: 'File search + code interpreter + web search',
        explanationHtml: `<h3>The Complete RAG Agent</h3><p>Combine all three tools. The agent decides <strong>which tool to use</strong>: file search for docs, code interpreter for analysis, web search for current info.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Automatic routing</strong><br>The agent reads tool descriptions and picks the right one for each sub-task.</div></div>`,
        codeFilename: 'rag_pipeline.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.tools <span class="kw">import</span> FileSearchTool, CodeInterpreterTool, WebSearchTool

agent = <span class="type">Agent</span>(
    name=<span class="str">"ResearchAssistant"</span>,
    instructions=<span class="str">"""Research assistant with three capabilities:
    1. Search internal docs (file_search)
    2. Run Python code (code_interpreter)
    3. Search the web (web_search)"""</span>,
    tools=[
        <span class="type">FileSearchTool</span>(files=[<span class="str">"docs/*.md"</span>]),
        <span class="type">CodeInterpreterTool</span>(),
        <span class="type">WebSearchTool</span>(),
    ],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(
    <span class="str">"Compare our Q3 revenue (in docs) vs industry average (web). Show % diff."</span>
))`,
        output: [
          { text: '$ python rag_pipeline.py', cls: 'prompt' },
          { text: '[ResearchAssistant] Planning approach...', cls: 'muted', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[Step 1] → file_search("Q3 revenue")', cls: 'info', delay: 300 },
          { text: '  Found: "Q3 2025 revenue: $4.2M" (quarterly-report.md)', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[Step 2] → web_search("SaaS industry average Q3 2025")', cls: 'info', delay: 300 },
          { text: '  Found: "Average SaaS Q3 revenue: $3.8M"', cls: 'success', delay: 500 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[Step 3] → code_interpreter("((4.2 - 3.8) / 3.8) * 100")', cls: 'info', delay: 300 },
          { text: '  Result: 10.526%', cls: 'success', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Our Q3 revenue ($4.2M) is 10.5% above the industry average ($3.8M).', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Three tools, one agent</strong> — file search for internal data, web search for benchmarks, code interpreter for calculations.</div><div class="annotation"><strong>Automatic routing</strong> — the agent chose the right tool for each step without explicit routing logic.</div><div class="annotation"><strong>Grounded response</strong> — the final answer cites specific sources, not hallucinated numbers.</div>`,
      },
    ],
  },
  // ─── Tutorial 5: Secure Agent Pipeline ───────────────────────────────
  {
    id: 'secure-pipeline',
    number: 5,
    title: 'Secure Agent Pipeline',
    subtitle: 'Middleware that protects, logs, and caches',
    description: 'Build production-grade middleware layers for security, logging, and caching around your agents.',
    difficulty: 'intermediate',
    estimatedMinutes: 10,
    icon: '🛡️',
    tags: ['AgentMiddleware', 'FunctionMiddleware', 'Security', 'Logging'],
    steps: [
      {
        title: 'Agent Middleware',
        subtitle: 'Wrap entire agent runs with security checks',
        explanationHtml: `<h3>Guarding the Gate</h3><p><code>AgentMiddleware</code> intercepts every agent invocation <strong>before</strong> the model is called. It receives the full context and can block, modify, or enrich the request.</p><p>This is the ideal place for <strong>input validation</strong>, <strong>PII detection</strong>, and <strong>policy enforcement</strong>.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Security first</strong><br>Agent middleware runs before any LLM call, so blocked requests never consume tokens or reach the model.</div></div>`,
        codeFilename: 'security_middleware.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, AgentMiddleware, RunContext

<span class="kw">class</span> <span class="type">SecurityMiddleware</span>(<span class="type">AgentMiddleware</span>):
    BLOCKED_KEYWORDS = [<span class="str">"password"</span>, <span class="str">"ssn"</span>, <span class="str">"credit card"</span>]

    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">on_invoke</span>(self, ctx: <span class="type">RunContext</span>, next):
        user_msg = ctx.input.lower()
        <span class="kw">for</span> kw <span class="kw">in</span> self.BLOCKED_KEYWORDS:
            <span class="kw">if</span> kw <span class="kw">in</span> user_msg:
                <span class="kw">raise</span> <span class="type">ValueError</span>(<span class="str">f"Blocked: sensitive keyword '<span class="kw">{</span>kw<span class="kw">}</span>'"</span>)
        <span class="kw">return</span> <span class="kw">await</span> <span class="fn">next</span>(ctx)

agent = <span class="type">Agent</span>(
    name=<span class="str">"SecureBot"</span>,
    instructions=<span class="str">"You are a helpful assistant."</span>,
    middleware=[<span class="type">SecurityMiddleware</span>()],
)

<span class="cm"># Test with safe and unsafe inputs</span>
<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    print(<span class="kw">await</span> agent.<span class="fn">run</span>(<span class="str">"What is the weather?"</span>))
    print(<span class="kw">await</span> agent.<span class="fn">run</span>(<span class="str">"What is my password?"</span>))

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python security_middleware.py', cls: 'prompt' },
          { text: '[SecurityMiddleware] Checking input: "What is the weather?"', cls: 'muted', delay: 200 },
          { text: '[SecurityMiddleware] ✓ Input passed security scan', cls: 'success', delay: 150 },
          { text: 'The current weather depends on your location...', cls: 'info', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[SecurityMiddleware] Checking input: "What is my password?"', cls: 'muted', delay: 200 },
          { text: '[SecurityMiddleware] ✗ Blocked: sensitive keyword \'password\'', cls: 'error', delay: 150 },
          { text: 'ValueError: Blocked: sensitive keyword \'password\'', cls: 'error', delay: 100 },
        ],
        annotationsHtml: `<h3>How It Works</h3><div class="annotation"><strong>AgentMiddleware</strong> subclass — override <code>on_invoke</code> to intercept the full run cycle.</div><div class="annotation"><strong>next(ctx)</strong> — calling <code>next</code> passes control to the next middleware or the agent itself. Skipping it blocks execution entirely.</div><div class="annotation"><strong>BLOCKED_KEYWORDS</strong> — a simple deny-list. In production you'd use regex patterns, a PII detection library, or a content classifier.</div>`,
      },
      {
        title: 'Function Middleware',
        subtitle: 'Wrap individual tool calls with logging and timing',
        explanationHtml: `<h3>Observing Tool Calls</h3><p><code>FunctionMiddleware</code> intercepts every <strong>tool invocation</strong> the agent makes. This lets you log, time, validate, or even mock individual function calls.</p><p>Unlike agent middleware which wraps the whole run, function middleware fires <strong>per tool call</strong> — an agent might trigger it multiple times in a single run.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Granular observability</strong><br>Function middleware is perfect for tracing which tools are called, how long they take, and what arguments they receive.</div></div>`,
        codeFilename: 'logging_middleware.py',
        codeHtml: `<span class="kw">import</span> time
<span class="kw">from</span> agents <span class="kw">import</span> Agent, FunctionMiddleware, FunctionContext

<span class="kw">class</span> <span class="type">LoggingFunctionMiddleware</span>(<span class="type">FunctionMiddleware</span>):
    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">on_invoke</span>(self, ctx: <span class="type">FunctionContext</span>, next):
        start = time.<span class="fn">perf_counter</span>()
        print(<span class="str">f"⚡ Calling <span class="kw">{</span>ctx.function_name<span class="kw">}</span>(<span class="kw">{</span>ctx.args<span class="kw">}</span>)"</span>)
        result = <span class="kw">await</span> <span class="fn">next</span>(ctx)
        elapsed = time.<span class="fn">perf_counter</span>() - start
        print(<span class="str">f"✓ <span class="kw">{</span>ctx.function_name<span class="kw">}</span> completed in <span class="kw">{</span>elapsed:.3f<span class="kw">}</span>s"</span>)
        <span class="kw">return</span> result

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">get_weather</span>(city: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"72°F and sunny in <span class="kw">{</span>city<span class="kw">}</span>"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"WeatherBot"</span>,
    tools=[get_weather],
    function_middleware=[<span class="type">LoggingFunctionMiddleware</span>()],
)`,
        output: [
          { text: '$ python logging_middleware.py', cls: 'prompt' },
          { text: '> "What\'s the weather in Seattle?"', cls: 'muted', delay: 200 },
          { text: '⚡ Calling get_weather({"city": "Seattle"})', cls: 'info', delay: 300 },
          { text: '✓ get_weather completed in 0.042s', cls: 'success', delay: 400 },
          { text: 'It\'s currently 72°F and sunny in Seattle!', cls: 'info', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>FunctionContext</strong> — contains <code>function_name</code>, <code>args</code>, and metadata about the tool being called.</div><div class="annotation"><strong>Timing wrapper</strong> — <code>perf_counter</code> before and after <code>next(ctx)</code> measures real execution time, including any async I/O.</div><div class="annotation"><strong>function_middleware</strong> — passed as a list to the Agent constructor, separate from agent-level middleware.</div>`,
      },
      {
        title: 'Chat Middleware',
        subtitle: 'Cache and intercept LLM completions',
        explanationHtml: `<h3>Intercepting the LLM</h3><p><code>ChatMiddleware</code> wraps the actual <strong>model call</strong>. This fires every time the agent sends messages to the LLM, making it the ideal layer for <strong>response caching</strong>, <strong>token tracking</strong>, and <strong>prompt rewriting</strong>.</p><p>A cache hit here avoids an expensive API call entirely.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Three layers</strong><br>Agent middleware → Chat middleware → Function middleware. Each wraps a different granularity of the agent lifecycle.</div></div>`,
        codeFilename: 'caching_middleware.py',
        codeHtml: `<span class="kw">import</span> hashlib
<span class="kw">from</span> agents <span class="kw">import</span> Agent, ChatMiddleware, ChatContext

<span class="kw">class</span> <span class="type">CachingChatMiddleware</span>(<span class="type">ChatMiddleware</span>):
    <span class="kw">def</span> <span class="fn">__init__</span>(self):
        self.cache = {}

    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">on_invoke</span>(self, ctx: <span class="type">ChatContext</span>, next):
        key = hashlib.<span class="fn">md5</span>(
            <span class="str">str</span>(ctx.messages).<span class="fn">encode</span>()
        ).<span class="fn">hexdigest</span>()

        <span class="kw">if</span> key <span class="kw">in</span> self.cache:
            print(<span class="str">"📦 Cache HIT — skipping LLM call"</span>)
            <span class="kw">return</span> self.cache[key]

        print(<span class="str">"🔄 Cache MISS — calling LLM"</span>)
        result = <span class="kw">await</span> <span class="fn">next</span>(ctx)
        self.cache[key] = result
        <span class="kw">return</span> result

agent = <span class="type">Agent</span>(
    name=<span class="str">"CachedBot"</span>,
    chat_middleware=[<span class="type">CachingChatMiddleware</span>()],
)`,
        output: [
          { text: '$ python caching_middleware.py', cls: 'prompt' },
          { text: '> First call: "Explain async/await"', cls: 'muted', delay: 200 },
          { text: '🔄 Cache MISS — calling LLM', cls: 'warn', delay: 300 },
          { text: 'async/await lets you write non-blocking code...', cls: 'info', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '> Second call: "Explain async/await"', cls: 'muted', delay: 200 },
          { text: '📦 Cache HIT — skipping LLM call', cls: 'success', delay: 150 },
          { text: 'async/await lets you write non-blocking code...', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>ChatContext</strong> — holds the full <code>messages</code> list and model config being sent to the LLM.</div><div class="annotation"><strong>Hash key</strong> — MD5 of the serialized messages gives a deterministic cache key. In production, use a proper cache store like Redis.</div><div class="annotation"><strong>Short-circuit</strong> — returning early from <code>on_invoke</code> without calling <code>next</code> bypasses the LLM entirely.</div>`,
      },
      {
        title: 'Chaining Middleware',
        subtitle: 'Compose multiple middleware into a pipeline',
        explanationHtml: `<h3>The Middleware Stack</h3><p>Middleware executes in <strong>order</strong> — the first middleware in the list wraps the second, which wraps the third, and so on. This creates a layered pipeline similar to HTTP middleware in web frameworks.</p><p>Combine all three layers for a robust, observable agent.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Execution order</strong><br>Middleware fires outside-in on the way down and inside-out on the way back. Security checks run first, caching checks second, logging wraps the innermost call.</div></div>`,
        codeFilename: 'pipeline.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool
<span class="kw">from</span> security_middleware <span class="kw">import</span> SecurityMiddleware
<span class="kw">from</span> logging_middleware <span class="kw">import</span> LoggingFunctionMiddleware
<span class="kw">from</span> caching_middleware <span class="kw">import</span> CachingChatMiddleware

<span class="decorator">@function_tool</span>
<span class="kw">def</span> <span class="fn">lookup_order</span>(order_id: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"Order <span class="kw">{</span>order_id<span class="kw">}</span>: shipped, arrives Thursday"</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"SupportBot"</span>,
    instructions=<span class="str">"You are a support agent."</span>,
    tools=[lookup_order],
    middleware=[<span class="type">SecurityMiddleware</span>()],
    chat_middleware=[<span class="type">CachingChatMiddleware</span>()],
    function_middleware=[<span class="type">LoggingFunctionMiddleware</span>()],
)

<span class="cm"># All three middleware layers fire in order</span>
<span class="kw">import</span> asyncio
asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"Where is order #12345?"</span>))`,
        output: [
          { text: '$ python pipeline.py', cls: 'prompt' },
          { text: '[1/3] SecurityMiddleware — scanning input...', cls: 'muted', delay: 200 },
          { text: '[1/3] SecurityMiddleware ✓ input clean', cls: 'success', delay: 150 },
          { text: '[2/3] CachingChatMiddleware — cache MISS', cls: 'warn', delay: 200 },
          { text: '[3/3] LoggingFunctionMiddleware — calling lookup_order({"order_id": "12345"})', cls: 'info', delay: 300 },
          { text: '[3/3] LoggingFunctionMiddleware ✓ completed in 0.038s', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Your order #12345 has shipped and arrives Thursday!', cls: 'info', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Three separate lists</strong> — <code>middleware</code>, <code>chat_middleware</code>, and <code>function_middleware</code> each target a different layer of the agent lifecycle.</div><div class="annotation"><strong>Composable by design</strong> — each middleware is a standalone class. Mix and match across agents without coupling.</div><div class="annotation"><strong>Numbered logging</strong> — the output shows the execution order: security → caching → logging, matching the layered architecture.</div>`,
      },
      {
        title: 'Production Patterns',
        subtitle: 'Telemetry, rate limiting, and error handling',
        explanationHtml: `<h3>Production-Grade Middleware</h3><p>Real deployments need <strong>telemetry</strong> (token counts, latency percentiles), <strong>rate limiting</strong> (per-user quotas), and <strong>error handling</strong> (graceful fallbacks).</p><p>Here's a telemetry middleware that tracks everything you need for an observability dashboard.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Never log raw prompts in production</strong><br>Telemetry should track metrics, not message content. PII can leak into log aggregators if you're not careful.</div></div>`,
        codeFilename: 'telemetry_middleware.py',
        codeHtml: `<span class="kw">import</span> time
<span class="kw">from</span> agents <span class="kw">import</span> AgentMiddleware, RunContext

<span class="kw">class</span> <span class="type">TelemetryMiddleware</span>(<span class="type">AgentMiddleware</span>):
    <span class="kw">def</span> <span class="fn">__init__</span>(self):
        self.metrics = {
            <span class="str">"total_runs"</span>: <span class="num">0</span>,
            <span class="str">"blocked"</span>: <span class="num">0</span>,
            <span class="str">"errors"</span>: <span class="num">0</span>,
            <span class="str">"avg_latency_ms"</span>: <span class="num">0</span>,
        }

    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">on_invoke</span>(self, ctx: <span class="type">RunContext</span>, next):
        self.metrics[<span class="str">"total_runs"</span>] += <span class="num">1</span>
        start = time.<span class="fn">perf_counter</span>()
        <span class="kw">try</span>:
            result = <span class="kw">await</span> <span class="fn">next</span>(ctx)
            elapsed = (time.<span class="fn">perf_counter</span>() - start) * <span class="num">1000</span>
            self.<span class="fn">_update_latency</span>(elapsed)
            <span class="kw">return</span> result
        <span class="kw">except</span> <span class="type">Exception</span> <span class="kw">as</span> e:
            self.metrics[<span class="str">"errors"</span>] += <span class="num">1</span>
            <span class="kw">raise</span>

    <span class="kw">def</span> <span class="fn">_update_latency</span>(self, ms):
        n = self.metrics[<span class="str">"total_runs"</span>]
        prev = self.metrics[<span class="str">"avg_latency_ms"</span>]
        self.metrics[<span class="str">"avg_latency_ms"</span>] = prev + (ms - prev) / n

    <span class="kw">def</span> <span class="fn">report</span>(self):
        <span class="kw">for</span> k, v <span class="kw">in</span> self.metrics.<span class="fn">items</span>():
            print(<span class="str">f"  <span class="kw">{</span>k<span class="kw">}</span>: <span class="kw">{</span>v<span class="kw">}</span>"</span>)`,
        output: [
          { text: '$ python telemetry_middleware.py', cls: 'prompt' },
          { text: '[Pipeline] Processing 5 test requests...', cls: 'muted', delay: 300 },
          { text: '[SecurityMiddleware] ✓✓✓✗✓ (1 blocked)', cls: 'warn', delay: 400 },
          { text: '[CachingChatMiddleware] 2 hits, 2 misses', cls: 'info', delay: 300 },
          { text: '[LoggingFunctionMiddleware] 3 tool calls logged', cls: 'info', delay: 200 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '📊 Telemetry Report:', cls: 'success', delay: 300 },
          { text: '  total_runs: 5', cls: 'info', delay: 100 },
          { text: '  blocked: 1', cls: 'warn', delay: 100 },
          { text: '  errors: 0', cls: 'success', delay: 100 },
          { text: '  avg_latency_ms: 187.4', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Running average</strong> — the <code>_update_latency</code> method uses an incremental mean, avoiding the need to store every data point.</div><div class="annotation"><strong>Error tracking</strong> — the <code>try/except</code> block counts errors without swallowing them. The exception is re-raised so the caller still sees it.</div><div class="annotation"><strong>Full pipeline</strong> — in production, wire these metrics into Prometheus, Datadog, or Application Insights for real-time dashboards.</div>`,
      },
    ],
  },

  // ─── Tutorial 6: Multi-Agent Workflows ───────────────────────────────
  {
    id: 'multi-agent-workflows',
    number: 6,
    title: 'Multi-Agent Workflows',
    subtitle: 'Orchestrate agents with executors and edges',
    description: 'Build complex workflows with conditional routing, parallel execution, and checkpointing using the workflow engine.',
    difficulty: 'advanced',
    estimatedMinutes: 20,
    icon: '⚙️',
    tags: ['Executor', 'WorkflowBuilder', 'Edges', 'Concurrent'],
    steps: [
      {
        title: 'Your First Workflow',
        subtitle: 'Class-based executors and the @executor decorator',
        explanationHtml: `<h3>Executors: The Building Blocks</h3><p>A <strong>workflow</strong> is a directed graph of <strong>executors</strong> — units of work that transform data. Each executor receives input, processes it, and passes output to the next node.</p><p>You can define executors as classes (for complex logic) or use the <code>@executor</code> decorator (for simple transforms).</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Executors vs Agents</strong><br>An executor is any callable unit in a workflow. An agent <em>can be</em> an executor, but so can a plain function — keeping lightweight steps fast and cheap.</div></div>`,
        codeFilename: 'first_workflow.py',
        codeHtml: `<span class="kw">from</span> agents.workflow <span class="kw">import</span> WorkflowBuilder, Executor, executor

<span class="kw">class</span> <span class="type">UpperCaseExecutor</span>(<span class="type">Executor</span>):
    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">execute</span>(self, data: <span class="type">str</span>) -> <span class="type">str</span>:
        <span class="kw">return</span> data.<span class="fn">upper</span>()

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">reverse_text</span>(data: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> data[::<span class="num">-1</span>]

workflow = (<span class="type">WorkflowBuilder</span>()
    .<span class="fn">add_node</span>(<span class="str">"upper"</span>, <span class="type">UpperCaseExecutor</span>())
    .<span class="fn">add_node</span>(<span class="str">"reverse"</span>, reverse_text)
    .<span class="fn">add_edge</span>(<span class="str">"upper"</span>, <span class="str">"reverse"</span>)
    .<span class="fn">build</span>()
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(workflow.<span class="fn">run</span>(<span class="str">"hello world"</span>))
print(result)`,
        output: [
          { text: '$ python first_workflow.py', cls: 'prompt' },
          { text: '[Workflow] Starting with input: "hello world"', cls: 'muted', delay: 200 },
          { text: '[Node: upper] "hello world" → "HELLO WORLD"', cls: 'info', delay: 300 },
          { text: '[Node: reverse] "HELLO WORLD" → "DLROW OLLEH"', cls: 'info', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'DLROW OLLEH', cls: 'success', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Class executor</strong> — <code>UpperCaseExecutor</code> extends <code>Executor</code> and overrides <code>execute</code>. Good for stateful or complex logic.</div><div class="annotation"><strong>@executor decorator</strong> — wraps a plain async function as an executor. Perfect for one-liners and pure transforms.</div><div class="annotation"><strong>WorkflowBuilder</strong> — fluent API: <code>add_node</code> registers executors, <code>add_edge</code> connects them, <code>build</code> validates and compiles the graph.</div>`,
      },
      {
        title: 'Agents as Executors',
        subtitle: 'Put an LLM-powered agent inside a workflow node',
        explanationHtml: `<h3>Mixing Agents and Functions</h3><p>Any <code>Agent</code> can be used as a workflow executor. The workflow engine calls <code>agent.run()</code> with the node's input and passes the result downstream.</p><p>This lets you mix <strong>cheap deterministic steps</strong> (string manipulation, filtering) with <strong>expensive LLM steps</strong> (summarization, classification) in a single graph.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Cost optimization</strong><br>Place deterministic executors before agent nodes to filter or preprocess data — so the LLM only sees what it needs to.</div></div>`,
        codeFilename: 'agent_executor.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.workflow <span class="kw">import</span> WorkflowBuilder, executor

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">fetch_article</span>(url: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="cm"># Simulated fetch</span>
    <span class="kw">return</span> <span class="str">"Long article about quantum computing... "</span> * <span class="num">50</span>

summarizer = <span class="type">Agent</span>(
    name=<span class="str">"Summarizer"</span>,
    instructions=<span class="str">"Summarize the text in 2 sentences."</span>,
)

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">format_output</span>(summary: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"📋 Summary: <span class="kw">{</span>summary<span class="kw">}</span>"</span>

workflow = (<span class="type">WorkflowBuilder</span>()
    .<span class="fn">add_node</span>(<span class="str">"fetch"</span>, fetch_article)
    .<span class="fn">add_node</span>(<span class="str">"summarize"</span>, summarizer)
    .<span class="fn">add_node</span>(<span class="str">"format"</span>, format_output)
    .<span class="fn">add_edge</span>(<span class="str">"fetch"</span>, <span class="str">"summarize"</span>)
    .<span class="fn">add_edge</span>(<span class="str">"summarize"</span>, <span class="str">"format"</span>)
    .<span class="fn">build</span>()
)`,
        output: [
          { text: '$ python agent_executor.py', cls: 'prompt' },
          { text: '[Node: fetch] Fetched 2,450 characters', cls: 'muted', delay: 300 },
          { text: '[Node: summarize] Agent processing...', cls: 'info', delay: 400 },
          { text: '[Node: summarize] ✓ Summarized to 2 sentences', cls: 'success', delay: 600 },
          { text: '[Node: format] Applying template...', cls: 'muted', delay: 150 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '📋 Summary: Quantum computing leverages quantum mechanical', cls: 'info', delay: 200, noBreak: true },
          { text: ' phenomena to process information exponentially faster. Recent', cls: 'info', append: true, delay: 100, noBreak: true },
          { text: ' breakthroughs in error correction bring us closer to practical applications.', cls: 'info', append: true, delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Agent as node</strong> — pass the <code>Agent</code> instance directly to <code>add_node</code>. The workflow engine detects it's an agent and calls <code>.run()</code> automatically.</div><div class="annotation"><strong>Pipeline pattern</strong> — fetch → summarize → format. The deterministic steps are instant; only the summarizer incurs LLM cost.</div><div class="annotation"><strong>Type flow</strong> — each executor transforms the data type: <code>str</code> (URL) → <code>str</code> (article) → <code>str</code> (summary) → <code>str</code> (formatted).</div>`,
      },
      {
        title: 'Conditional Routing',
        subtitle: 'Branch workflows based on runtime conditions',
        explanationHtml: `<h3>Dynamic Edges</h3><p>Not every workflow is a straight line. <strong>Conditional edges</strong> let you route data to different nodes based on the output of a previous step.</p><p>Define a routing function that returns the name of the next node. The workflow engine follows that edge dynamically at runtime.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Guard clauses</strong><br>Routing functions are plain Python — use any logic you want, from simple string checks to ML classifiers.</div></div>`,
        codeFilename: 'conditional_routing.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.workflow <span class="kw">import</span> WorkflowBuilder, executor

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">classify_sentiment</span>(text: <span class="type">str</span>) -> <span class="type">dict</span>:
    positive_words = {<span class="str">"love"</span>, <span class="str">"great"</span>, <span class="str">"amazing"</span>, <span class="str">"happy"</span>}
    <span class="kw">if</span> <span class="kw">any</span>(w <span class="kw">in</span> text.lower() <span class="kw">for</span> w <span class="kw">in</span> positive_words):
        <span class="kw">return</span> {<span class="str">"text"</span>: text, <span class="str">"sentiment"</span>: <span class="str">"positive"</span>}
    <span class="kw">return</span> {<span class="str">"text"</span>: text, <span class="str">"sentiment"</span>: <span class="str">"negative"</span>}

<span class="kw">def</span> <span class="fn">route_by_sentiment</span>(data: <span class="type">dict</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> data[<span class="str">"sentiment"</span>]  <span class="cm"># "positive" or "negative"</span>

positive_agent = <span class="type">Agent</span>(name=<span class="str">"Cheerful"</span>, instructions=<span class="str">"Respond enthusiastically."</span>)
negative_agent = <span class="type">Agent</span>(name=<span class="str">"Empathetic"</span>, instructions=<span class="str">"Respond with empathy."</span>)

workflow = (<span class="type">WorkflowBuilder</span>()
    .<span class="fn">add_node</span>(<span class="str">"classify"</span>, classify_sentiment)
    .<span class="fn">add_node</span>(<span class="str">"positive"</span>, positive_agent)
    .<span class="fn">add_node</span>(<span class="str">"negative"</span>, negative_agent)
    .<span class="fn">add_conditional_edge</span>(<span class="str">"classify"</span>, route_by_sentiment)
    .<span class="fn">build</span>()
)`,
        output: [
          { text: '$ python conditional_routing.py', cls: 'prompt' },
          { text: '> Input: "I love this product, it\'s amazing!"', cls: 'muted', delay: 200 },
          { text: '[Node: classify] Sentiment: positive', cls: 'info', delay: 300 },
          { text: '[Router] → routing to "positive" branch', cls: 'warn', delay: 200 },
          { text: '[Node: positive] "That\'s wonderful to hear! 🎉"', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 300 },
          { text: '> Input: "This is broken and frustrating"', cls: 'muted', delay: 200 },
          { text: '[Node: classify] Sentiment: negative', cls: 'info', delay: 300 },
          { text: '[Router] → routing to "negative" branch', cls: 'warn', delay: 200 },
          { text: '[Node: negative] "I\'m sorry you\'re having trouble. Let me help."', cls: 'success', delay: 400 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>add_conditional_edge</strong> — takes a source node and a routing function. The function's return value must match a registered node name.</div><div class="annotation"><strong>Routing function</strong> — <code>route_by_sentiment</code> returns <code>"positive"</code> or <code>"negative"</code>, which are the exact node names registered in the builder.</div><div class="annotation"><strong>Different agents</strong> — each branch uses a different agent with different instructions, tailoring the response to the user's mood.</div>`,
      },
      {
        title: 'Concurrent Execution',
        subtitle: 'Fan-out to parallel executors for speed',
        explanationHtml: `<h3>Parallel Processing</h3><p>When multiple executors don't depend on each other, run them <strong>concurrently</strong>. The workflow engine launches them as parallel async tasks and waits for all to complete before continuing.</p><p>Use <code>add_fan_out</code> to split and <code>add_fan_in</code> to merge results back together.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Real speedup</strong><br>Three 2-second API calls in parallel take ~2 seconds total, not 6. Fan-out is essential for multi-source research tasks.</div></div>`,
        codeFilename: 'concurrent_workflow.py',
        codeHtml: `<span class="kw">from</span> agents.workflow <span class="kw">import</span> WorkflowBuilder, executor
<span class="kw">import</span> asyncio

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">research_arxiv</span>(topic: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">await</span> asyncio.<span class="fn">sleep</span>(<span class="num">2</span>)  <span class="cm"># Simulated API call</span>
    <span class="kw">return</span> <span class="str">f"arXiv: 3 papers on <span class="kw">{</span>topic<span class="kw">}</span>"</span>

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">research_wikipedia</span>(topic: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">await</span> asyncio.<span class="fn">sleep</span>(<span class="num">2</span>)
    <span class="kw">return</span> <span class="str">f"Wikipedia: overview of <span class="kw">{</span>topic<span class="kw">}</span>"</span>

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">research_news</span>(topic: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">await</span> asyncio.<span class="fn">sleep</span>(<span class="num">2</span>)
    <span class="kw">return</span> <span class="str">f"News: 5 recent articles on <span class="kw">{</span>topic<span class="kw">}</span>"</span>

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">merge_results</span>(results: <span class="type">list</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">"\\n"</span>.<span class="fn">join</span>(results)

workflow = (<span class="type">WorkflowBuilder</span>()
    .<span class="fn">add_fan_out</span>(<span class="str">"split"</span>, [research_arxiv, research_wikipedia, research_news])
    .<span class="fn">add_fan_in</span>(<span class="str">"merge"</span>, merge_results)
    .<span class="fn">build</span>()
)`,
        output: [
          { text: '$ python concurrent_workflow.py', cls: 'prompt' },
          { text: '[Fan-out] Launching 3 parallel executors...', cls: 'info', delay: 300 },
          { text: '  ├─ research_arxiv    ⏳ running...', cls: 'muted', delay: 100 },
          { text: '  ├─ research_wikipedia ⏳ running...', cls: 'muted', delay: 100 },
          { text: '  └─ research_news     ⏳ running...', cls: 'muted', delay: 100 },
          { text: '', cls: 'muted', delay: 600 },
          { text: '  ├─ research_arxiv    ✓ done (2.01s)', cls: 'success', delay: 100 },
          { text: '  ├─ research_wikipedia ✓ done (2.03s)', cls: 'success', delay: 100 },
          { text: '  └─ research_news     ✓ done (1.98s)', cls: 'success', delay: 100 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[Fan-in] Merging 3 results (total wall time: 2.04s)', cls: 'info', delay: 200 },
          { text: 'arXiv: 3 papers on quantum computing', cls: 'info', delay: 100 },
          { text: 'Wikipedia: overview of quantum computing', cls: 'info', delay: 100 },
          { text: 'News: 5 recent articles on quantum computing', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>add_fan_out</strong> — takes a node name and a list of executors. All executors receive the same input and run concurrently via <code>asyncio.gather</code>.</div><div class="annotation"><strong>add_fan_in</strong> — collects all fan-out results into a list and passes them to the merge executor.</div><div class="annotation"><strong>Wall time</strong> — all three 2-second tasks completed in ~2 seconds total, demonstrating real parallel execution.</div>`,
      },
      {
        title: 'Checkpointing',
        subtitle: 'Save and resume workflow state',
        explanationHtml: `<h3>Resilient Workflows</h3><p>Long-running workflows can fail midway through. <strong>Checkpointing</strong> saves the state after each node completes, so you can <strong>resume from the last successful step</strong> instead of starting over.</p><p>This is critical for workflows that call expensive APIs or process large datasets.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Checkpoint storage</strong><br>By default, checkpoints are stored in memory. For production, use a persistent store like Redis or Azure Blob Storage so state survives process restarts.</div></div>`,
        codeFilename: 'checkpoint_workflow.py',
        codeHtml: `<span class="kw">from</span> agents.workflow <span class="kw">import</span> WorkflowBuilder, executor, CheckpointStore

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">step_a</span>(data: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"A(<span class="kw">{</span>data<span class="kw">}</span>)"</span>

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">step_b</span>(data: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"B(<span class="kw">{</span>data<span class="kw">}</span>)"</span>

<span class="decorator">@executor</span>
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">step_c</span>(data: <span class="type">str</span>) -> <span class="type">str</span>:
    <span class="kw">return</span> <span class="str">f"C(<span class="kw">{</span>data<span class="kw">}</span>)"</span>

store = <span class="type">CheckpointStore</span>()

workflow = (<span class="type">WorkflowBuilder</span>()
    .<span class="fn">add_node</span>(<span class="str">"a"</span>, step_a)
    .<span class="fn">add_node</span>(<span class="str">"b"</span>, step_b)
    .<span class="fn">add_node</span>(<span class="str">"c"</span>, step_c)
    .<span class="fn">add_edge</span>(<span class="str">"a"</span>, <span class="str">"b"</span>)
    .<span class="fn">add_edge</span>(<span class="str">"b"</span>, <span class="str">"c"</span>)
    .<span class="fn">set_checkpoint_store</span>(store)
    .<span class="fn">build</span>()
)

<span class="cm"># Run, then resume from checkpoint</span>
<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    run_id = <span class="kw">await</span> workflow.<span class="fn">run</span>(<span class="str">"start"</span>, run_id=<span class="str">"run-001"</span>)
    <span class="cm"># Simulate failure after step B, then resume</span>
    result = <span class="kw">await</span> workflow.<span class="fn">resume</span>(run_id=<span class="str">"run-001"</span>)
    print(result)

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python checkpoint_workflow.py', cls: 'prompt' },
          { text: '[Run: run-001] Starting workflow...', cls: 'muted', delay: 200 },
          { text: '[Node: a] ✓ checkpoint saved', cls: 'success', delay: 300 },
          { text: '[Node: b] ✓ checkpoint saved', cls: 'success', delay: 300 },
          { text: '[Node: c] ✗ simulated failure!', cls: 'error', delay: 300 },
          { text: '', cls: 'muted', delay: 400 },
          { text: '[Resume: run-001] Restoring from checkpoint at node "c"', cls: 'warn', delay: 300 },
          { text: '[Node: c] ✓ completed (skipped a, b)', cls: 'success', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'C(B(A(start)))', cls: 'success', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>CheckpointStore</strong> — saves intermediate results after each node. Swap in <code>RedisCheckpointStore</code> or <code>BlobCheckpointStore</code> for persistence.</div><div class="annotation"><strong>run_id</strong> — a unique identifier for each workflow run. Used to look up saved checkpoints when resuming.</div><div class="annotation"><strong>resume()</strong> — loads the last checkpoint and resumes from the next unfinished node, skipping already-completed work.</div>`,
      },
    ],
  },

  // ─── Tutorial 7: Agent Composition ───────────────────────────────────
  {
    id: 'agent-composition',
    number: 7,
    title: 'Agent Composition',
    subtitle: 'Nest agents, hand off, and connect via MCP',
    description: 'Combine agents into powerful teams using as_tool(), hand-offs, nested delegation, and MCP integration.',
    difficulty: 'advanced',
    estimatedMinutes: 15,
    icon: '🔗',
    tags: ['as_tool()', 'Nested Agents', 'Hand-off', 'MCP'],
    steps: [
      {
        title: 'Agent as Tool',
        subtitle: 'Convert a specialist agent into a callable tool',
        explanationHtml: `<h3>The as_tool() Pattern</h3><p>Every agent has an <code>.as_tool()</code> method that wraps it as a <strong>function tool</strong>. The outer agent can then call the inner agent like any other tool — the framework handles the delegation automatically.</p><p>This is the simplest way to compose agents: the outer agent decides <em>when</em> to delegate, and the inner agent handles the <em>how</em>.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Encapsulation</strong><br>The outer agent only sees the tool's name and description. It doesn't know (or care) that there's another LLM behind it.</div></div>`,
        codeFilename: 'agent_as_tool.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent, function_tool

weather_agent = <span class="type">Agent</span>(
    name=<span class="str">"WeatherSpecialist"</span>,
    instructions=<span class="str">"You provide accurate weather forecasts."</span>,
    tools=[<span class="fn">function_tool</span>(<span class="kw">lambda</span> city: <span class="str">f"72°F, sunny in <span class="kw">{</span>city<span class="kw">}</span>"</span>, name=<span class="str">"lookup"</span>)],
)

planner = <span class="type">Agent</span>(
    name=<span class="str">"TripPlanner"</span>,
    instructions=<span class="str">"Help users plan trips. Use tools for details."</span>,
    tools=[
        weather_agent.<span class="fn">as_tool</span>(
            name=<span class="str">"check_weather"</span>,
            description=<span class="str">"Get weather forecast for a city"</span>,
        ),
    ],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(planner.<span class="fn">run</span>(<span class="str">"What's the weather in Tokyo?"</span>))
print(result)`,
        output: [
          { text: '$ python agent_as_tool.py', cls: 'prompt' },
          { text: '[TripPlanner] Processing: "What\'s the weather in Tokyo?"', cls: 'muted', delay: 200 },
          { text: '[TripPlanner] → calling tool: check_weather("Tokyo")', cls: 'info', delay: 300 },
          { text: '  [WeatherSpecialist] Looking up weather for Tokyo...', cls: 'muted', delay: 400 },
          { text: '  [WeatherSpecialist] ✓ "72°F, sunny in Tokyo"', cls: 'success', delay: 300 },
          { text: '[TripPlanner] ← received weather data', cls: 'info', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'The weather in Tokyo is currently 72°F and sunny — perfect for sightseeing!', cls: 'success', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>.as_tool()</strong> — converts the agent into a tool with a name and description. The outer agent sees it in its tool list just like any function tool.</div><div class="annotation"><strong>Nested execution</strong> — when the planner calls <code>check_weather</code>, the framework runs the weather agent's full pipeline (including its own tools) transparently.</div><div class="annotation"><strong>Result flow</strong> — the weather agent's text response becomes the tool's return value, which the planner incorporates into its final answer.</div>`,
      },
      {
        title: 'Nested Agents',
        subtitle: 'Multiple specialist agents under one orchestrator',
        explanationHtml: `<h3>Team of Specialists</h3><p>Scale the <code>as_tool()</code> pattern to multiple agents. Each specialist handles a different domain, and the orchestrator decides which ones to call based on the user's request.</p><p>The orchestrator can call multiple specialists in a single turn, combining their outputs into a coherent response.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Tool descriptions matter</strong><br>The orchestrator picks which specialist to call based on the tool description. Write clear, specific descriptions so the LLM routes correctly.</div></div>`,
        codeFilename: 'nested_agents.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent

weather_agent = <span class="type">Agent</span>(name=<span class="str">"Weather"</span>, instructions=<span class="str">"Provide weather info."</span>)
flight_agent = <span class="type">Agent</span>(name=<span class="str">"Flights"</span>, instructions=<span class="str">"Find flight options."</span>)
hotel_agent = <span class="type">Agent</span>(name=<span class="str">"Hotels"</span>, instructions=<span class="str">"Recommend hotels."</span>)

travel_planner = <span class="type">Agent</span>(
    name=<span class="str">"TravelPlanner"</span>,
    instructions=<span class="str">"Plan complete trips using your specialist tools."</span>,
    tools=[
        weather_agent.<span class="fn">as_tool</span>(
            name=<span class="str">"check_weather"</span>,
            description=<span class="str">"Get weather forecast for a destination"</span>,
        ),
        flight_agent.<span class="fn">as_tool</span>(
            name=<span class="str">"search_flights"</span>,
            description=<span class="str">"Search available flights to a city"</span>,
        ),
        hotel_agent.<span class="fn">as_tool</span>(
            name=<span class="str">"find_hotels"</span>,
            description=<span class="str">"Find hotels in a city with ratings"</span>,
        ),
    ],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(travel_planner.<span class="fn">run</span>(<span class="str">"Plan a trip to Barcelona next week"</span>))`,
        output: [
          { text: '$ python nested_agents.py', cls: 'prompt' },
          { text: '[TravelPlanner] Planning trip to Barcelona...', cls: 'muted', delay: 200 },
          { text: '[TravelPlanner] → check_weather("Barcelona")', cls: 'info', delay: 300 },
          { text: '  [Weather] ✓ 68°F, partly cloudy', cls: 'success', delay: 400 },
          { text: '[TravelPlanner] → search_flights("Barcelona")', cls: 'info', delay: 200 },
          { text: '  [Flights] ✓ 3 options from $289', cls: 'success', delay: 400 },
          { text: '[TravelPlanner] → find_hotels("Barcelona")', cls: 'info', delay: 200 },
          { text: '  [Hotels] ✓ 5 hotels, top rated: Hotel Arts 4.8★', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'Here\'s your Barcelona trip plan:', cls: 'info', delay: 200 },
          { text: '🌤️ Weather: 68°F, partly cloudy — pack a light jacket', cls: 'info', delay: 100 },
          { text: '✈️ Flights: Best deal $289 round-trip on Delta', cls: 'info', delay: 100 },
          { text: '🏨 Hotels: Hotel Arts (4.8★) from $195/night', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Three specialists</strong> — each agent has a focused domain: weather, flights, hotels. The orchestrator delegates to all three.</div><div class="annotation"><strong>Sequential tool calls</strong> — the LLM calls each tool one by one. If you need parallel calls, use the workflow engine's fan-out instead.</div><div class="annotation"><strong>Unified response</strong> — the planner combines all three results into a single coherent trip plan for the user.</div>`,
      },
      {
        title: 'Hand-off Pattern',
        subtitle: 'Transfer conversation control between agents',
        explanationHtml: `<h3>Agent Hand-off</h3><p>Sometimes one agent needs to <strong>pass the entire conversation</strong> to another agent — not just call it as a tool. The <strong>hand-off pattern</strong> transfers control so the new agent continues the conversation directly with the user.</p><p>This is different from <code>as_tool()</code>: the original agent <em>exits</em> and the new agent <em>takes over</em>.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Hand-off vs Tool call</strong><br>Tool call: outer agent stays in control, gets a result back. Hand-off: outer agent exits, new agent takes over the conversation entirely.</div></div>`,
        codeFilename: 'handoff_pattern.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent

billing_agent = <span class="type">Agent</span>(
    name=<span class="str">"BillingSpecialist"</span>,
    instructions=<span class="str">"You handle billing questions. Be precise with numbers."</span>,
)

tech_agent = <span class="type">Agent</span>(
    name=<span class="str">"TechSupport"</span>,
    instructions=<span class="str">"You troubleshoot technical issues step by step."</span>,
)

triage_agent = <span class="type">Agent</span>(
    name=<span class="str">"Triage"</span>,
    instructions=<span class="str">"""Determine if the user needs billing help or
    tech support, then hand off to the right specialist."""</span>,
    handoffs=[
        billing_agent,
        tech_agent,
    ],
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(triage_agent.<span class="fn">run</span>(<span class="str">"I was charged twice for my subscription"</span>))
print(<span class="str">f"Handled by: <span class="kw">{</span>result.last_agent.name<span class="kw">}</span>"</span>)`,
        output: [
          { text: '$ python handoff_pattern.py', cls: 'prompt' },
          { text: '[Triage] Analyzing: "I was charged twice for my subscription"', cls: 'muted', delay: 200 },
          { text: '[Triage] This is a billing issue → handing off...', cls: 'warn', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '─── Hand-off: Triage → BillingSpecialist ───', cls: 'warn', delay: 300 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[BillingSpecialist] I can see the duplicate charge on your', cls: 'info', delay: 300, noBreak: true },
          { text: ' account. I\'ve initiated a refund of $14.99 which will', cls: 'info', delay: 100, append: true, noBreak: true },
          { text: ' appear within 3-5 business days.', cls: 'info', delay: 100, append: true },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Handled by: BillingSpecialist', cls: 'success', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>handoffs=[...]</strong> — pass a list of agents that this agent can hand off to. The LLM decides when and which agent to transfer to.</div><div class="annotation"><strong>Conversation transfer</strong> — the full message history is passed to the new agent, so it has full context without re-asking questions.</div><div class="annotation"><strong>result.last_agent</strong> — after the run, you can inspect which agent actually produced the final response.</div>`,
      },
      {
        title: 'MCP Integration',
        subtitle: 'Connect agents to external MCP tool servers',
        explanationHtml: `<h3>Model Context Protocol</h3><p>The <strong>Model Context Protocol (MCP)</strong> is a standard for exposing tools over a transport layer (stdio, HTTP). Agents can connect to any MCP server and use its tools as if they were local function tools.</p><p>This means your agent can use tools written in <em>any language</em>, running in <em>any process</em> — including third-party services.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>MCP is universal</strong><br>MCP servers can be written in Python, TypeScript, Rust, or any language. The protocol handles serialization and transport.</div></div>`,
        codeFilename: 'mcp_integration.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.mcp <span class="kw">import</span> MCPStdioTool

<span class="cm"># Connect to a local MCP server for file operations</span>
file_tools = <span class="type">MCPStdioTool</span>(
    command=<span class="str">"npx"</span>,
    args=[<span class="str">"-y"</span>, <span class="str">"@anthropic/mcp-server-filesystem"</span>, <span class="str">"/tmp/workspace"</span>],
)

agent = <span class="type">Agent</span>(
    name=<span class="str">"FileManager"</span>,
    instructions=<span class="str">"Manage files using the filesystem tools."</span>,
    mcp_tools=[file_tools],
)

<span class="kw">import</span> asyncio

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    <span class="kw">async</span> <span class="kw">with</span> file_tools:
        result = <span class="kw">await</span> agent.<span class="fn">run</span>(<span class="str">"List all .py files in the workspace"</span>)
        print(result)

asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python mcp_integration.py', cls: 'prompt' },
          { text: '[MCP] Connecting to @anthropic/mcp-server-filesystem...', cls: 'muted', delay: 400 },
          { text: '[MCP] ✓ Connected — 5 tools available:', cls: 'success', delay: 300 },
          { text: '  read_file, write_file, list_directory, move_file, search_files', cls: 'muted', delay: 100 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[FileManager] → list_directory("/tmp/workspace", "*.py")', cls: 'info', delay: 300 },
          { text: '[MCP] ✓ list_directory returned 3 results', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: 'Found 3 Python files:', cls: 'info', delay: 200 },
          { text: '  - main.py (2.4 KB)', cls: 'info', delay: 100 },
          { text: '  - utils.py (1.1 KB)', cls: 'info', delay: 100 },
          { text: '  - test_main.py (890 B)', cls: 'info', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>MCPStdioTool</strong> — launches an MCP server as a subprocess, communicating over stdin/stdout. The <code>command</code> and <code>args</code> specify how to start the server.</div><div class="annotation"><strong>async with</strong> — the MCP connection is managed as an async context manager. Tools are discovered on connect and cleaned up on exit.</div><div class="annotation"><strong>mcp_tools=[...]</strong> — pass MCP tool providers to the agent. Their tools are merged with any local function tools.</div>`,
      },
      {
        title: 'Full Orchestration',
        subtitle: 'A complete multi-agent system with all patterns',
        explanationHtml: `<h3>Putting It All Together</h3><p>Combine <code>as_tool()</code>, <code>handoffs</code>, and <code>MCP</code> into a single orchestration system. The main agent delegates to specialists, who can further delegate or use external tools.</p><p>This pattern scales to arbitrarily complex systems while keeping each agent focused and testable.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Cost awareness</strong><br>Each nested agent call is a separate LLM invocation. Monitor token usage in production to avoid runaway costs from deep delegation chains.</div></div>`,
        codeFilename: 'full_orchestration.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.mcp <span class="kw">import</span> MCPStdioTool

<span class="cm"># MCP: external database tool</span>
db_tools = <span class="type">MCPStdioTool</span>(command=<span class="str">"npx"</span>, args=[<span class="str">"mcp-server-sqlite"</span>, <span class="str">"data.db"</span>])

<span class="cm"># Specialists</span>
researcher = <span class="type">Agent</span>(name=<span class="str">"Researcher"</span>, instructions=<span class="str">"Find information online."</span>)
analyst = <span class="type">Agent</span>(name=<span class="str">"Analyst"</span>, instructions=<span class="str">"Analyze data."</span>, mcp_tools=[db_tools])
writer = <span class="type">Agent</span>(name=<span class="str">"Writer"</span>, instructions=<span class="str">"Write clear reports."</span>)
reviewer = <span class="type">Agent</span>(name=<span class="str">"Reviewer"</span>, instructions=<span class="str">"Review for accuracy."</span>)

orchestrator = <span class="type">Agent</span>(
    name=<span class="str">"Orchestrator"</span>,
    instructions=<span class="str">"Coordinate the team to answer complex questions."</span>,
    tools=[
        researcher.<span class="fn">as_tool</span>(name=<span class="str">"research"</span>, description=<span class="str">"Research a topic"</span>),
        analyst.<span class="fn">as_tool</span>(name=<span class="str">"analyze"</span>, description=<span class="str">"Analyze data with SQL"</span>),
        writer.<span class="fn">as_tool</span>(name=<span class="str">"write"</span>, description=<span class="str">"Write a report section"</span>),
        reviewer.<span class="fn">as_tool</span>(name=<span class="str">"review"</span>, description=<span class="str">"Review text for accuracy"</span>),
    ],
)`,
        output: [
          { text: '$ python full_orchestration.py', cls: 'prompt' },
          { text: '> "Analyze Q4 sales trends and write a summary report"', cls: 'muted', delay: 200 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '[Orchestrator] Planning approach...', cls: 'info', delay: 400 },
          { text: '[Orchestrator] → research("Q4 sales trends 2025")', cls: 'info', delay: 200 },
          { text: '  [Researcher] ✓ Found 12 relevant data points', cls: 'success', delay: 500 },
          { text: '[Orchestrator] → analyze("SELECT month, revenue FROM sales...")', cls: 'info', delay: 200 },
          { text: '  [Analyst] [MCP:sqlite] ✓ Query returned 3 rows', cls: 'success', delay: 500 },
          { text: '[Orchestrator] → write("Q4 showed 23% growth...")', cls: 'info', delay: 200 },
          { text: '  [Writer] ✓ Draft complete (247 words)', cls: 'success', delay: 500 },
          { text: '[Orchestrator] → review("Q4 showed 23% growth...")', cls: 'info', delay: 200 },
          { text: '  [Reviewer] ✓ Approved with minor edits', cls: 'success', delay: 400 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '✓ Report complete — 4 agents, 5 tool calls, 2.3s total', cls: 'success', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Mixed composition</strong> — the analyst uses MCP tools for database access, while other agents are pure LLM. The orchestrator doesn't care about the implementation details.</div><div class="annotation"><strong>4 specialists</strong> — research, analyze, write, review. Each is independently testable and reusable across different orchestrators.</div><div class="annotation"><strong>Sequential coordination</strong> — the orchestrator calls tools in a logical order: research → analyze → write → review, building on each result.</div>`,
      },
    ],
  },

  // ─── Tutorial 8: Deploy to Production ────────────────────────────────
  {
    id: 'deploy-production',
    number: 8,
    title: 'Deploy to Production',
    subtitle: 'Structured output, skills, A2A, and Azure hosting',
    description: 'Ship your agent to production with structured outputs, discoverable skills, A2A protocol, and serverless Azure Functions.',
    difficulty: 'advanced',
    estimatedMinutes: 15,
    icon: '🚀',
    tags: ['Structured Output', 'Skills', 'A2A', 'Azure Functions'],
    steps: [
      {
        title: 'Structured Outputs',
        subtitle: 'Schema-validated JSON responses from agents',
        explanationHtml: `<h3>Typed Responses</h3><p>By default, agents return free-form text. In production, you often need <strong>structured, schema-validated JSON</strong> that downstream systems can parse reliably.</p><p>Pass a <code>Pydantic</code> model as <code>response_format</code> and the framework guarantees the output matches your schema — or raises a validation error.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>No parsing needed</strong><br>The result object has a <code>.parsed</code> property that returns a fully typed Pydantic instance. No JSON parsing, no try/except.</div></div>`,
        codeFilename: 'structured_output.py',
        codeHtml: `<span class="kw">from</span> pydantic <span class="kw">import</span> BaseModel
<span class="kw">from</span> agents <span class="kw">import</span> Agent

<span class="kw">class</span> <span class="type">FlightRecommendation</span>(<span class="type">BaseModel</span>):
    airline: <span class="type">str</span>
    flight_number: <span class="type">str</span>
    price_usd: <span class="type">float</span>
    departure: <span class="type">str</span>
    arrival: <span class="type">str</span>
    confidence: <span class="type">float</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"FlightFinder"</span>,
    instructions=<span class="str">"Recommend the best flight for the user's trip."</span>,
    response_format=<span class="type">FlightRecommendation</span>,
)

<span class="kw">import</span> asyncio
result = asyncio.<span class="fn">run</span>(agent.<span class="fn">run</span>(<span class="str">"NYC to London, next Friday, economy"</span>))
flight = result.parsed
print(<span class="str">f"<span class="kw">{</span>flight.airline<span class="kw">}</span> <span class="kw">{</span>flight.flight_number<span class="kw">}</span>: $<span class="kw">{</span>flight.price_usd<span class="kw">}</span>"</span>)
print(<span class="str">f"Type of price_usd: <span class="kw">{</span>type(flight.price_usd).__name__<span class="kw">}</span>"</span>)`,
        output: [
          { text: '$ python structured_output.py', cls: 'prompt' },
          { text: '[FlightFinder] Generating structured response...', cls: 'muted', delay: 300 },
          { text: '{', cls: 'info', delay: 400 },
          { text: '  "airline": "British Airways",', cls: 'info', delay: 80 },
          { text: '  "flight_number": "BA178",', cls: 'info', delay: 80 },
          { text: '  "price_usd": 487.50,', cls: 'info', delay: 80 },
          { text: '  "departure": "2025-03-07T19:30:00",', cls: 'info', delay: 80 },
          { text: '  "arrival": "2025-03-08T07:45:00",', cls: 'info', delay: 80 },
          { text: '  "confidence": 0.92', cls: 'info', delay: 80 },
          { text: '}', cls: 'info', delay: 80 },
          { text: '', cls: 'muted', delay: 200 },
          { text: 'British Airways BA178: $487.5', cls: 'success', delay: 150 },
          { text: 'Type of price_usd: float', cls: 'success', delay: 100 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Pydantic model</strong> — define your output schema as a <code>BaseModel</code>. The framework sends the JSON schema to the LLM and validates the response.</div><div class="annotation"><strong>response_format</strong> — pass the model class (not an instance) to the agent constructor.</div><div class="annotation"><strong>result.parsed</strong> — returns a fully typed Pydantic instance with correct Python types (<code>float</code>, not <code>str</code>).</div>`,
      },
      {
        title: 'Agent Skills',
        subtitle: 'Discoverable capabilities with SKILL.md',
        explanationHtml: `<h3>Self-Describing Agents</h3><p><strong>Skills</strong> are markdown files (<code>SKILL.md</code>) that describe what an agent can do in a standardized format. The <code>FileAgentSkillsProvider</code> loads skills from a directory, letting agents <strong>discover</strong> and <strong>advertise</strong> their capabilities at runtime.</p><p>This enables a marketplace pattern where agents find and use each other's skills dynamically.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Convention over configuration</strong><br>Skills follow a simple markdown convention. No code generation, no schema compilation — just a text file that humans and agents can both read.</div></div>`,
        codeFilename: 'agent_skills.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.skills <span class="kw">import</span> FileAgentSkillsProvider

<span class="cm"># Load skills from ./skills/ directory</span>
<span class="cm"># Each subfolder contains a SKILL.md file</span>
skills_provider = <span class="type">FileAgentSkillsProvider</span>(path=<span class="str">"./skills"</span>)

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">main</span>():
    skills = <span class="kw">await</span> skills_provider.<span class="fn">list_skills</span>()
    print(<span class="str">f"Discovered <span class="kw">{</span>len(skills)<span class="kw">}</span> skills:"</span>)
    <span class="kw">for</span> skill <span class="kw">in</span> skills:
        print(<span class="str">f"  - <span class="kw">{</span>skill.name<span class="kw">}</span>: <span class="kw">{</span>skill.description<span class="kw">}</span>"</span>)

    agent = <span class="type">Agent</span>(
        name=<span class="str">"SkillfulAgent"</span>,
        instructions=<span class="str">"Use discovered skills to help users."</span>,
        skills_provider=skills_provider,
    )
    result = <span class="kw">await</span> agent.<span class="fn">run</span>(<span class="str">"Translate 'hello' to Japanese"</span>)
    print(result)

<span class="kw">import</span> asyncio
asyncio.<span class="fn">run</span>(<span class="fn">main</span>())`,
        output: [
          { text: '$ python agent_skills.py', cls: 'prompt' },
          { text: '[SkillsProvider] Scanning ./skills/ ...', cls: 'muted', delay: 300 },
          { text: 'Discovered 3 skills:', cls: 'info', delay: 200 },
          { text: '  - translation: Translate text between 40+ languages', cls: 'info', delay: 100 },
          { text: '  - summarization: Summarize long documents', cls: 'info', delay: 100 },
          { text: '  - code_review: Review code for bugs and style', cls: 'info', delay: 100 },
          { text: '', cls: 'muted', delay: 200 },
          { text: '[SkillfulAgent] Matched skill: translation', cls: 'info', delay: 300 },
          { text: '[SkillfulAgent] Executing translation skill...', cls: 'muted', delay: 400 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '"hello" in Japanese is: こんにちは (konnichiwa)', cls: 'success', delay: 300 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>FileAgentSkillsProvider</strong> — scans a directory for <code>SKILL.md</code> files and parses them into structured skill metadata.</div><div class="annotation"><strong>skills_provider</strong> — passed to the agent, which queries it at runtime to discover what capabilities are available.</div><div class="annotation"><strong>Dynamic matching</strong> — the agent matches the user's request to the most relevant skill and executes it, without hard-coded routing.</div>`,
      },
      {
        title: 'A2A Protocol',
        subtitle: 'Agent-to-agent communication over the network',
        explanationHtml: `<h3>Remote Agent Calls</h3><p>The <strong>Agent-to-Agent (A2A) protocol</strong> lets agents communicate over HTTP. An agent publishes an <strong>agent card</strong> describing its capabilities, and other agents can discover and call it remotely.</p><p>This is how you build distributed agent systems — agents running on different servers, in different languages, coordinating as a team.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Authentication required</strong><br>A2A supports API key and OAuth authentication. Never expose agent endpoints without auth in production.</div></div>`,
        codeFilename: 'a2a_server.py',
        codeHtml: `<span class="kw">from</span> agents <span class="kw">import</span> Agent
<span class="kw">from</span> agents.a2a <span class="kw">import</span> A2AServer, AgentCard

agent = <span class="type">Agent</span>(
    name=<span class="str">"TranslationService"</span>,
    instructions=<span class="str">"Translate text between languages accurately."</span>,
)

card = <span class="type">AgentCard</span>(
    name=<span class="str">"TranslationService"</span>,
    description=<span class="str">"Translates text between 40+ languages."</span>,
    url=<span class="str">"https://translate.example.com"</span>,
    version=<span class="str">"1.0.0"</span>,
    capabilities=[<span class="str">"translation"</span>, <span class="str">"language_detection"</span>],
)

server = <span class="type">A2AServer</span>(agent=agent, card=card, port=<span class="num">8080</span>)
server.<span class="fn">start</span>()

<span class="cm"># --- Client side (another agent) ---</span>
<span class="kw">from</span> agents.a2a <span class="kw">import</span> A2AClient

<span class="kw">async</span> <span class="kw">def</span> <span class="fn">call_remote</span>():
    client = <span class="type">A2AClient</span>(url=<span class="str">"https://translate.example.com"</span>)
    card = <span class="kw">await</span> client.<span class="fn">get_card</span>()
    result = <span class="kw">await</span> client.<span class="fn">send</span>(<span class="str">"Translate 'good morning' to French"</span>)
    print(result)`,
        output: [
          { text: '$ python a2a_server.py', cls: 'prompt' },
          { text: '[A2A] Server starting on port 8080...', cls: 'muted', delay: 300 },
          { text: '[A2A] ✓ Agent card published at /.well-known/agent.json', cls: 'success', delay: 200 },
          { text: '[A2A] ✓ Listening for requests...', cls: 'success', delay: 200 },
          { text: '', cls: 'muted', delay: 400 },
          { text: '[A2A] ← Incoming request from RemoteClient', cls: 'info', delay: 300 },
          { text: '[TranslationService] Processing: "Translate \'good morning\' to French"', cls: 'muted', delay: 400 },
          { text: '[A2A] → Response: "Bonjour — \'good morning\' in French"', cls: 'success', delay: 300 },
          { text: '', cls: 'muted', delay: 100 },
          { text: '{"status": "completed", "result": "Bonjour — \'good morning\' in French"}', cls: 'info', delay: 200 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>AgentCard</strong> — a JSON document describing the agent's name, capabilities, URL, and version. Published at <code>/.well-known/agent.json</code> for discovery.</div><div class="annotation"><strong>A2AServer</strong> — wraps an agent as an HTTP server that accepts A2A protocol requests and returns structured responses.</div><div class="annotation"><strong>A2AClient</strong> — connects to a remote A2A server, fetches its card, and sends messages. The protocol handles serialization and error handling.</div>`,
      },
      {
        title: 'Azure Functions',
        subtitle: 'Deploy agents as serverless endpoints',
        explanationHtml: `<h3>Serverless Hosting</h3><p><strong>Azure Functions</strong> provide auto-scaling, pay-per-invocation hosting for your agents. Each HTTP request spins up a function instance, runs the agent, and returns the response.</p><p>This is the fastest path from prototype to production — no infrastructure management, automatic scaling, built-in monitoring.</p>`,
        calloutsHtml: `<div class="concept-callout"><div class="callout-icon">💡</div><div><strong>Cold starts</strong><br>First invocation may take 1-2 seconds for cold start. Use Azure Functions Premium plan for pre-warmed instances in latency-sensitive applications.</div></div>`,
        codeFilename: 'function_app.py',
        codeHtml: `<span class="kw">import</span> azure.functions <span class="kw">as</span> func
<span class="kw">import</span> json
<span class="kw">from</span> agents <span class="kw">import</span> Agent

app = func.<span class="type">FunctionApp</span>()

agent = <span class="type">Agent</span>(
    name=<span class="str">"ProductionAgent"</span>,
    instructions=<span class="str">"You are a helpful customer support agent."</span>,
)

<span class="decorator">@app.route</span>(route=<span class="str">"agent"</span>, methods=[<span class="str">"POST"</span>])
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">agent_endpoint</span>(req: func.<span class="type">HttpRequest</span>) -> func.<span class="type">HttpResponse</span>:
    body = req.<span class="fn">get_json</span>()
    message = body.<span class="fn">get</span>(<span class="str">"message"</span>, <span class="str">""</span>)

    result = <span class="kw">await</span> agent.<span class="fn">run</span>(message)

    <span class="kw">return</span> func.<span class="type">HttpResponse</span>(
        json.<span class="fn">dumps</span>({<span class="str">"response"</span>: <span class="type">str</span>(result), <span class="str">"agent"</span>: result.last_agent.name}),
        mimetype=<span class="str">"application/json"</span>,
    )

<span class="decorator">@app.route</span>(route=<span class="str">"health"</span>, methods=[<span class="str">"GET"</span>])
<span class="kw">async</span> <span class="kw">def</span> <span class="fn">health_check</span>(req: func.<span class="type">HttpRequest</span>) -> func.<span class="type">HttpResponse</span>:
    <span class="kw">return</span> func.<span class="type">HttpResponse</span>(<span class="str">"OK"</span>, status_code=<span class="num">200</span>)`,
        output: [
          { text: '$ func start', cls: 'prompt' },
          { text: 'Azure Functions Core Tools v4.0.5', cls: 'muted', delay: 300 },
          { text: 'Functions:', cls: 'muted', delay: 200 },
          { text: '  agent_endpoint: [POST] http://localhost:7071/api/agent', cls: 'info', delay: 100 },
          { text: '  health_check:   [GET]  http://localhost:7071/api/health', cls: 'info', delay: 100 },
          { text: '', cls: 'muted', delay: 400 },
          { text: '$ curl -X POST http://localhost:7071/api/agent \\', cls: 'prompt', delay: 200 },
          { text: '  -H "Content-Type: application/json" \\', cls: 'prompt' },
          { text: '  -d \'{"message": "How do I reset my password?"}\'', cls: 'prompt' },
          { text: '', cls: 'muted', delay: 500 },
          { text: '{', cls: 'success', delay: 300 },
          { text: '  "response": "To reset your password, go to Settings > Security > Reset Password.",', cls: 'success', delay: 80 },
          { text: '  "agent": "ProductionAgent"', cls: 'success', delay: 80 },
          { text: '}', cls: 'success', delay: 80 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>FunctionApp</strong> — Azure Functions v2 programming model. Decorators define HTTP routes, just like Flask or FastAPI.</div><div class="annotation"><strong>async endpoint</strong> — the agent runs asynchronously inside the function. Azure Functions supports async Python natively.</div><div class="annotation"><strong>Health check</strong> — a simple GET endpoint for load balancers and uptime monitoring. Always include one in production.</div>`,
      },
      {
        title: 'Production Checklist',
        subtitle: 'Best practices for shipping agents',
        explanationHtml: `<h3>Ship with Confidence</h3><p>A production-ready agent needs more than working code. This checklist covers the essential non-functional requirements: <strong>health checks</strong>, <strong>structured logging</strong>, <strong>error boundaries</strong>, <strong>graceful shutdown</strong>, and <strong>metrics export</strong>.</p><p>Here's a complete production agent that combines everything from this tutorial series.</p>`,
        calloutsHtml: `<div class="concept-callout warn"><div class="callout-icon">🔒</div><div><strong>Checklist</strong><br>✅ Structured outputs ✅ Middleware pipeline ✅ Error handling ✅ Health endpoint ✅ Metrics ✅ Auth ✅ Rate limiting ✅ Logging</div></div>`,
        codeFilename: 'production_agent.py',
        codeHtml: `<span class="kw">import</span> logging, time
<span class="kw">from</span> agents <span class="kw">import</span> Agent, AgentMiddleware, RunContext
<span class="kw">from</span> pydantic <span class="kw">import</span> BaseModel

logging.<span class="fn">basicConfig</span>(level=logging.INFO, format=<span class="str">"%(asctime)s %(message)s"</span>)
log = logging.<span class="fn">getLogger</span>(<span class="str">"agent"</span>)

<span class="kw">class</span> <span class="type">SupportResponse</span>(<span class="type">BaseModel</span>):
    answer: <span class="type">str</span>
    category: <span class="type">str</span>
    confidence: <span class="type">float</span>

<span class="kw">class</span> <span class="type">ProductionMiddleware</span>(<span class="type">AgentMiddleware</span>):
    <span class="kw">async</span> <span class="kw">def</span> <span class="fn">on_invoke</span>(self, ctx: <span class="type">RunContext</span>, next):
        start = time.<span class="fn">perf_counter</span>()
        <span class="kw">try</span>:
            result = <span class="kw">await</span> <span class="fn">next</span>(ctx)
            ms = (time.<span class="fn">perf_counter</span>() - start) * <span class="num">1000</span>
            log.<span class="fn">info</span>(<span class="str">f"✓ <span class="kw">{</span>ms:.0f<span class="kw">}</span>ms | agent=<span class="kw">{</span>ctx.agent.name<span class="kw">}</span>"</span>)
            <span class="kw">return</span> result
        <span class="kw">except</span> <span class="type">Exception</span> <span class="kw">as</span> e:
            log.<span class="fn">error</span>(<span class="str">f"✗ <span class="kw">{</span>type(e).__name__<span class="kw">}</span>: <span class="kw">{</span>e<span class="kw">}</span>"</span>)
            <span class="kw">raise</span>

agent = <span class="type">Agent</span>(
    name=<span class="str">"ProductionSupport"</span>,
    instructions=<span class="str">"You are a production support agent."</span>,
    response_format=<span class="type">SupportResponse</span>,
    middleware=[<span class="type">ProductionMiddleware</span>()],
)`,
        output: [
          { text: '$ python production_agent.py', cls: 'prompt' },
          { text: '2025-03-02 10:15:32 Starting production agent...', cls: 'muted', delay: 300 },
          { text: '2025-03-02 10:15:32 ✓ Health check: OK', cls: 'success', delay: 200 },
          { text: '2025-03-02 10:15:32 ✓ Middleware: ProductionMiddleware loaded', cls: 'success', delay: 100 },
          { text: '2025-03-02 10:15:32 ✓ Response format: SupportResponse', cls: 'success', delay: 100 },
          { text: '2025-03-02 10:15:32 ✓ Agent ready', cls: 'success', delay: 100 },
          { text: '', cls: 'muted', delay: 400 },
          { text: '2025-03-02 10:15:33 ← Request: "How do I upgrade my plan?"', cls: 'info', delay: 300 },
          { text: '2025-03-02 10:15:34 ✓ 847ms | agent=ProductionSupport', cls: 'success', delay: 500 },
          { text: '{', cls: 'info', delay: 150 },
          { text: '  "answer": "Go to Settings > Billing > Change Plan to upgrade.",', cls: 'info', delay: 80 },
          { text: '  "category": "billing",', cls: 'info', delay: 80 },
          { text: '  "confidence": 0.95', cls: 'info', delay: 80 },
          { text: '}', cls: 'info', delay: 80 },
        ],
        annotationsHtml: `<h3>Breakdown</h3><div class="annotation"><strong>Structured logging</strong> — timestamps and structured fields make logs searchable in production log aggregators like Azure Monitor or ELK.</div><div class="annotation"><strong>Error boundary</strong> — the middleware catches and logs all exceptions, then re-raises them so the HTTP layer can return a proper error response.</div><div class="annotation"><strong>Combined patterns</strong> — structured output (<code>SupportResponse</code>) + middleware (<code>ProductionMiddleware</code>) + logging. This is the minimum viable production agent.</div>`,
      },
    ],
  },
];

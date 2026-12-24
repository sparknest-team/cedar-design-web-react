Provide locale (`locale`), default size (`size`), reading direction (`dir`), class prefix (`prefixCls`), and shared content (`renderEmpty`, `loading`) to descendants. Configuration scopes to the current subtree by default; use `ThemeProvider` for themes while `ConfigProvider` handles locale, size, direction, and shared content.

## Basic examples

### Basic usage

Set a shared `size` for descendants through `ConfigProvider` and toggle between `sm` and `lg`; nested `Input` and `Button` inherit the size without repeating `size`.

<demo src="./__demos__/ProviderDemo.en-US.tsx"></demo>

## Shared content

### Empty states and loading indicators

Supported descendants consume `renderEmpty` and `loading`; the provider does not render them itself. An empty inner provider inherits shared content while local content or `icon` props take precedence.

<demo src="./__demos__/SharedContent.en-US.tsx"></demo>

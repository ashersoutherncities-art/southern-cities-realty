/**
 * Site-wide HighLevel Live Chat embed. Keep a plain script so it is present in
 * the server-rendered HTML. SMS opt-in needs its own approved consent flow.
 */
export function ChatWidget() {
  return (
    <script
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="6b17ae77c103c4765126bc8e"
      data-source="WEB_USER"
    />
  )
}

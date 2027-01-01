// Inline success / error banner. message = { type: "success"|"error", text }
export default function Message({ message }) {
  if (!message?.text) return null;
  return (
    <p className={"message message-" + message.type} role="status">
      {message.text}
    </p>
  );
}

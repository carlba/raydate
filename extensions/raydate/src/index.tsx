import { Detail, ActionPanel, Action } from "@raycast/api";

export default function Command() {
  const isoDateTime = new Date().toISOString();

  return (
    <Detail
      markdown={`# Current Date & Time\n\n\`\`\`\n${isoDateTime}\n\`\`\``}
      actions={
        <ActionPanel>
          <Action.CopyToClipboard title="Copy to Clipboard" content={isoDateTime} />
        </ActionPanel>
      }
    />
  );
}

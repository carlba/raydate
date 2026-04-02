import { Action, ActionPanel, Detail, updateCommandMetadata } from '@raycast/api';
import { useEffect, useState } from 'react';

export default function Command() {
  const [isoDateTime, setIsoDateTime] = useState(() => new Date().toISOString());

  useEffect(() => {
    const tick = () => {
      const current = new Date().toISOString();
      setIsoDateTime(current);
      void updateCommandMetadata({ subtitle: current });
    };

    tick();
    const intervalId = setInterval(tick, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, []);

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

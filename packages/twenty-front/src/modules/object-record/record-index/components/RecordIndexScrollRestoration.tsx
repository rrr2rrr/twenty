import { useIsRecordIndexRestoredFromSplitView } from '@/object-record/record-index/hooks/useIsRecordIndexRestoredFromSplitView';
import { ScrollRestorationEffect } from '@/ui/utilities/scroll/components/ScrollRestorationEffect';

export const RecordIndexScrollRestoration = () => {
  const isRestoredFromSplitView = useIsRecordIndexRestoredFromSplitView();

  return isRestoredFromSplitView ? (
    <ScrollRestorationEffect source="component-state" />
  ) : null;
};

import { isNonEmptyString } from '@sniptt/guards';
import { useRef } from 'react';

import { useObjectPermissionsForObject } from '@/object-record/hooks/useObjectPermissionsForObject';
import { hasRecordGroupsComponentSelector } from '@/object-record/record-group/states/selectors/hasRecordGroupsComponentSelector';
import { RecordTableBodyEffectsWrapper } from '@/object-record/record-table/components/RecordTableBodyEffectsWrapper';
import { RecordTableContent } from '@/object-record/record-table/components/RecordTableContent';
import { RecordTableEmpty } from '@/object-record/record-table/components/RecordTableEmpty';
import { RecordTableScrollToFocusedCellEffect } from '@/object-record/record-table/components/RecordTableScrollToFocusedCellEffect';
import { RecordTableScrollToFocusedRowEffect } from '@/object-record/record-table/components/RecordTableScrollToFocusedRowEffect';
import { RECORD_TABLE_CLICK_OUTSIDE_LISTENER_ID } from '@/object-record/record-table/constants/RecordTableClickOutsideListenerId';
import { useRecordTableContextOrThrow } from '@/object-record/record-table/contexts/RecordTableContext';
import { useResetRecordSelection } from '@/object-record/record-selection/hooks/useResetRecordSelection';
import { recordTableBodyDisplayComponentSelector } from '@/object-record/record-table/states/selectors/recordTableBodyDisplayComponentSelector';
import { useClickOutsideListener } from '@/ui/utilities/pointer-event/hooks/useClickOutsideListener';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';
import { canAccessThroughAllRecordsOrRlsPermission } from 'twenty-shared/utils';

export const RecordTable = () => {
  const { recordTableId, objectNameSingular, objectMetadataItem } =
    useRecordTableContextOrThrow();

  const objectPermissions = useObjectPermissionsForObject(
    objectMetadataItem.id,
  );

  const tableBodyRef = useRef<HTMLDivElement>(null);

  const { toggleClickOutside } = useClickOutsideListener(
    RECORD_TABLE_CLICK_OUTSIDE_LISTENER_ID,
  );

  const recordTableBodyDisplay = useAtomComponentSelectorValue(
    recordTableBodyDisplayComponentSelector,
    recordTableId,
  );

  const hasRecordGroups = useAtomComponentSelectorValue(
    hasRecordGroupsComponentSelector,
    recordTableId,
  );

  // The group tabs render inside the table body, so it stays mounted for them
  const shouldShowEmptyTable =
    recordTableBodyDisplay === 'empty' && !hasRecordGroups;

  const shouldShowTableContent =
    recordTableBodyDisplay !== 'waiting-for-fields' && !shouldShowEmptyTable;

  const { resetRecordSelection } = useResetRecordSelection(recordTableId);

  if (!isNonEmptyString(objectNameSingular)) {
    return <></>;
  }

  const handleDragSelectionStart = () => {
    resetRecordSelection();
    toggleClickOutside(false);
  };

  const handleDragSelectionEnd = () => {
    toggleClickOutside(true);
  };

  return (
    <>
      {canAccessThroughAllRecordsOrRlsPermission({
        objectRecordsPermissions: objectPermissions,
        operationType: 'read',
      }) && (
        <>
          <RecordTableBodyEffectsWrapper
            hasRecordGroups={hasRecordGroups}
            tableBodyRef={tableBodyRef}
          />
          <RecordTableScrollToFocusedCellEffect />
          <RecordTableScrollToFocusedRowEffect />
        </>
      )}
      {shouldShowEmptyTable && <RecordTableEmpty tableBodyRef={tableBodyRef} />}
      {shouldShowTableContent && (
        <RecordTableContent
          tableBodyRef={tableBodyRef}
          handleDragSelectionStart={handleDragSelectionStart}
          handleDragSelectionEnd={handleDragSelectionEnd}
          hasRecordGroups={hasRecordGroups}
          recordTableId={recordTableId}
        />
      )}
    </>
  );
};

import { useStore } from 'jotai';
import { useEffect } from 'react';
import { isDefined } from 'twenty-shared/utils';

import { lastFieldMetadataItemUpdateState } from '@/object-metadata/states/lastFieldMetadataItemUpdateState';
import { visibleRecordFieldsComponentSelector } from '@/object-record/record-field/states/visibleRecordFieldsComponentSelector';
import { RecordTableVisibleRowsRefreshContext } from '@/object-record/record-table/contexts/RecordTableVisibleRowsRefreshContext';
import { lastProcessedFieldMetadataUpdateIdComponentState } from '@/object-record/record-table/virtualization/states/lastProcessedFieldMetadataUpdateIdComponentState';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';
import { useAtomComponentStateCallbackState } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateCallbackState';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';

export const RecordTableVirtualizedFieldMetadataUpdateEffect = () => {
  const store = useStore();
  const refreshVisibleRows =
    RecordTableVisibleRowsRefreshContext.useContextOrThrow();
  const visibleRecordFields = useAtomComponentSelectorValue(
    visibleRecordFieldsComponentSelector,
  );
  const lastFieldMetadataItemUpdate = useAtomStateValue(
    lastFieldMetadataItemUpdateState,
  );
  const lastProcessedFieldMetadataUpdateIdAtom =
    useAtomComponentStateCallbackState(
      lastProcessedFieldMetadataUpdateIdComponentState,
    );

  useEffect(() => {
    if (
      !isDefined(lastFieldMetadataItemUpdate) ||
      lastFieldMetadataItemUpdate.id ===
        store.get(lastProcessedFieldMetadataUpdateIdAtom)
    ) {
      return;
    }

    const isFieldInCurrentView = visibleRecordFields.some(
      (field) =>
        field.fieldMetadataItemId ===
        lastFieldMetadataItemUpdate.fieldMetadataItemId,
    );

    if (!isFieldInCurrentView) {
      return;
    }

    store.set(
      lastProcessedFieldMetadataUpdateIdAtom,
      lastFieldMetadataItemUpdate.id,
    );
    void refreshVisibleRows();
  }, [
    lastFieldMetadataItemUpdate,
    lastProcessedFieldMetadataUpdateIdAtom,
    refreshVisibleRows,
    store,
    visibleRecordFields,
  ]);

  return null;
};

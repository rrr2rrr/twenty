import { visibleRecordFieldsComponentSelector } from '@/object-record/record-field/states/visibleRecordFieldsComponentSelector';
import { isRecordGroupTabsDisplayedComponentSelector } from '@/object-record/record-group/states/selectors/isRecordGroupTabsDisplayedComponentSelector';
import { recordIndexHasRecordsComponentSelector } from '@/object-record/record-index/states/selectors/recordIndexHasRecordsComponentSelector';
import { RecordTableComponentInstanceContext } from '@/object-record/record-table/states/context/RecordTableComponentInstanceContext';
import { isRecordTableEmptyStateHiddenComponentState } from '@/object-record/record-table/states/isRecordTableEmptyStateHiddenComponentState';
import { isRecordTableInitialLoadingComponentState } from '@/object-record/record-table/states/isRecordTableInitialLoadingComponentState';
import { createAtomComponentSelector } from '@/ui/utilities/state/jotai/utils/createAtomComponentSelector';
import { isNonEmptyArray } from 'twenty-shared/utils';

type RecordTableBodyDisplay =
  | 'waiting-for-fields'
  | 'loading'
  | 'empty'
  | 'empty-with-tabs'
  | 'rows';

export const recordTableBodyDisplayComponentSelector =
  createAtomComponentSelector<RecordTableBodyDisplay>({
    key: 'recordTableBodyDisplayComponentSelector',
    componentInstanceContext: RecordTableComponentInstanceContext,
    get:
      (componentStateKey) =>
      ({ get }) => {
        const isLoading = get(
          isRecordTableInitialLoadingComponentState,
          componentStateKey,
        );

        if (
          isLoading &&
          !isNonEmptyArray(
            get(visibleRecordFieldsComponentSelector, componentStateKey),
          )
        ) {
          return 'waiting-for-fields';
        }

        if (get(recordIndexHasRecordsComponentSelector, componentStateKey)) {
          return 'rows';
        }

        if (isLoading) {
          return 'loading';
        }

        if (
          get(isRecordTableEmptyStateHiddenComponentState, componentStateKey)
        ) {
          return 'rows';
        }

        const isRecordGroupTabsDisplayed = get(
          isRecordGroupTabsDisplayedComponentSelector,
          componentStateKey,
        );

        return isRecordGroupTabsDisplayed ? 'empty-with-tabs' : 'empty';
      },
  });

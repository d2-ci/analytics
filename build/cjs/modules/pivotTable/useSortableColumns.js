"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSortableColumns = void 0;
var _react = require("react");
var _pivotTableConstants = require("./pivotTableConstants.js");
const useSortableColumns = engine => {
  /* A sort belongs to the engine it was applied to: `engine.sort` reorders
   * that engine's rows. A new engine (after an update or a refetch) starts
   * unsorted, so the sort is stored with its engine and only counts while
   * that engine is current. Resolving it during render, rather than resetting
   * it in an effect, avoids rendering the table a second time with a stale
   * sort icon. */
  const [sortState, setSortState] = (0, _react.useState)({
    engine,
    sortBy: null
  });
  const resolvedSortBy = sortState.engine === engine ? sortState.sortBy : null;
  const onSortByColumn = column => {
    let order = _pivotTableConstants.SORT_ORDER_ASCENDING;
    if (resolvedSortBy && resolvedSortBy.column === column) {
      if (resolvedSortBy.order === _pivotTableConstants.SORT_ORDER_ASCENDING) {
        order = _pivotTableConstants.SORT_ORDER_DESCENDING;
      } else if (resolvedSortBy.order === _pivotTableConstants.SORT_ORDER_DESCENDING) {
        engine.clearSort();
        setSortState({
          engine,
          sortBy: null
        });
        return;
      }
    }
    engine.sort(column, order);
    setSortState({
      engine,
      sortBy: {
        column,
        order
      }
    }); // Force a re-render
  };
  return {
    sortBy: resolvedSortBy,
    onSortByColumn
  };
};
exports.useSortableColumns = useSortableColumns;
"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useSortableColumns = void 0;
var _react = require("react");
var _pivotTableConstants = require("./pivotTableConstants.js");
const useSortableColumns = engine => {
  /* The sort belongs to the engine it was applied to. A new engine (after an
   * update or a refetch) starts unsorted, so a sort kept for an older engine
   * no longer applies and is dropped. */
  const [sortState, setSortState] = (0, _react.useState)({
    engine,
    sortBy: null
  });
  const sortBy = sortState.engine === engine ? sortState.sortBy : null;
  const onSortByColumn = column => {
    let order = _pivotTableConstants.SORT_ORDER_ASCENDING;
    if (sortBy && sortBy.column === column) {
      if (sortBy.order === _pivotTableConstants.SORT_ORDER_ASCENDING) {
        order = _pivotTableConstants.SORT_ORDER_DESCENDING;
      } else if (sortBy.order === _pivotTableConstants.SORT_ORDER_DESCENDING) {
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
    sortBy,
    onSortByColumn
  };
};
exports.useSortableColumns = useSortableColumns;
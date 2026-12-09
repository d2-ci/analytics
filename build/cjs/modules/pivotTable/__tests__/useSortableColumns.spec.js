"use strict";

var _react = require("@testing-library/react");
var _pivotTableConstants = require("../pivotTableConstants.js");
var _useSortableColumns = require("../useSortableColumns.js");
const createEngine = () => ({
  sort: jest.fn(),
  clearSort: jest.fn()
});
const renderSortableColumns = engine => (0, _react.renderHook)(({
  engine
}) => (0, _useSortableColumns.useSortableColumns)(engine), {
  initialProps: {
    engine
  }
});
describe('useSortableColumns', () => {
  it('cycles a column through ascending, descending and unsorted', () => {
    const engine = createEngine();
    const {
      result
    } = renderSortableColumns(engine);
    (0, _react.act)(() => result.current.onSortByColumn(2));
    expect(engine.sort).toHaveBeenLastCalledWith(2, _pivotTableConstants.SORT_ORDER_ASCENDING);
    expect(result.current.sortBy).toEqual({
      column: 2,
      order: _pivotTableConstants.SORT_ORDER_ASCENDING
    });
    (0, _react.act)(() => result.current.onSortByColumn(2));
    expect(engine.sort).toHaveBeenLastCalledWith(2, _pivotTableConstants.SORT_ORDER_DESCENDING);
    expect(result.current.sortBy).toEqual({
      column: 2,
      order: _pivotTableConstants.SORT_ORDER_DESCENDING
    });
    (0, _react.act)(() => result.current.onSortByColumn(2));
    expect(engine.clearSort).toHaveBeenCalledTimes(1);
    expect(result.current.sortBy).toBeNull();
  });

  /* A new engine is built from fresh data and starts unsorted, so a sort
   * icon left over from the previous engine would claim a sort that is not
   * there (DHIS2-22626). */
  it('resets the sort when the engine is replaced', () => {
    const engine = createEngine();
    const {
      result,
      rerender
    } = renderSortableColumns(engine);
    (0, _react.act)(() => result.current.onSortByColumn(2));
    expect(result.current.sortBy).not.toBeNull();
    const newEngine = createEngine();
    rerender({
      engine: newEngine
    });
    expect(result.current.sortBy).toBeNull();
    (0, _react.act)(() => result.current.onSortByColumn(2));
    expect(newEngine.sort).toHaveBeenLastCalledWith(2, _pivotTableConstants.SORT_ORDER_ASCENDING);
    expect(result.current.sortBy).toEqual({
      column: 2,
      order: _pivotTableConstants.SORT_ORDER_ASCENDING
    });
  });
});
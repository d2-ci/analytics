"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.useTableClipping = void 0;
var _react = require("react");
var _clipPartitionedAxis = require("./clipPartitionedAxis.js");
var _pivotTableConstants = require("./pivotTableConstants.js");
var _useScrollPosition = require("./useScrollPosition.js");
const useTableClipping = ({
  containerRef,
  width,
  height,
  engine
}) => {
  var _engine$visualization;
  const scrollPosition = (0, _useScrollPosition.useScrollPosition)(containerRef);
  const lineHeight = engine.fontSize + engine.cellPadding * 2 + 2;
  const hasFilterRow = Boolean((_engine$visualization = engine.visualization.filters) === null || _engine$visualization === void 0 ? void 0 : _engine$visualization.length);
  const rows = (0, _react.useMemo)(() => {
    // The title, subtitle and filter rows, as `PivotTableTitleRows` renders them
    const titleRowsSize = [engine.options.title, engine.options.subtitle, hasFilterRow].filter(Boolean).length * lineHeight;
    const columnHeadersSize = engine.adaptiveClippingController.rows.headerSize;
    const hiddenTitleRowsSize = Math.min(scrollPosition.y, titleRowsSize);
    // Fixed column headers stay in view, the title rows above them scroll away
    const viewportPosition = engine.options.fixColumnHeaders ? scrollPosition.y - hiddenTitleRowsSize : Math.max(0, scrollPosition.y - titleRowsSize - columnHeadersSize);
    const viewportWidth = height - (engine.options.fixColumnHeaders ? titleRowsSize - hiddenTitleRowsSize + columnHeadersSize : Math.max(titleRowsSize + columnHeadersSize - scrollPosition.y, 0));
    return (0, _clipPartitionedAxis.clipPartitionedAxis)({
      partitionSize: _pivotTableConstants.CLIPPED_AXIS_PARTITION_SIZE_PX,
      partitions: engine.adaptiveClippingController.rows.partitions,
      axisMap: engine.rowMap,
      widthMap: engine.adaptiveClippingController.rows.sizes,
      viewportWidth,
      viewportPosition,
      totalWidth: engine.adaptiveClippingController.rows.totalSize
    });
  }, [scrollPosition.y, height, lineHeight, engine.adaptiveClippingController.rows.headerSize, engine.adaptiveClippingController.rows.partitions, engine.adaptiveClippingController.rows.sizes, engine.adaptiveClippingController.rows.totalSize, engine.options.fixColumnHeaders, engine.rowMap, engine.options.title, engine.options.subtitle, hasFilterRow]);
  const columns = (0, _react.useMemo)(() => {
    const viewportPosition = Math.max(0, engine.options.fixRowHeaders ? scrollPosition.x : scrollPosition.x - engine.adaptiveClippingController.columns.headerSize);
    const viewportWidth = width - (engine.options.fixRowHeaders ? engine.adaptiveClippingController.columns.headerSize : Math.max(engine.adaptiveClippingController.columns.headerSize - scrollPosition.x, 0));
    return (0, _clipPartitionedAxis.clipPartitionedAxis)({
      partitionSize: _pivotTableConstants.CLIPPED_AXIS_PARTITION_SIZE_PX,
      partitions: engine.adaptiveClippingController.columns.partitions,
      axisMap: engine.columnMap,
      widthMap: engine.adaptiveClippingController.columns.sizes,
      viewportWidth,
      viewportPosition,
      totalWidth: engine.adaptiveClippingController.columns.totalSize
    });
  }, [scrollPosition.x, width, engine.adaptiveClippingController.columns.headerSize, engine.adaptiveClippingController.columns.partitions, engine.adaptiveClippingController.columns.sizes, engine.adaptiveClippingController.columns.totalSize, engine.options.fixRowHeaders, engine.columnMap]);
  return {
    rows,
    columns,
    scrollPosition
  };
};
exports.useTableClipping = useTableClipping;
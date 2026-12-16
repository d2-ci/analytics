import _JSXStyle from "styled-jsx/style";
import PropTypes from 'prop-types';
import React from 'react';
import { PivotTableCell } from './PivotTableCell.js';
import { usePivotTableEngine } from './PivotTableEngineContext.js';
import { PivotTableHeaderCell } from './PivotTableHeaderCell.js';
import { PivotTableSortIcon } from './PivotTableSortIcon.js';
import { cell as cellStyle } from './styles/PivotTable.style.js';
export const PivotTableColumnHeaderCell = ({
  clippingResult,
  index,
  level,
  onSortByColumn,
  sortBy
}) => {
  var _engine$adaptiveClipp;
  const engine = usePivotTableEngine();
  const width = (_engine$adaptiveClipp = engine.adaptiveClippingController.columns.sizes[engine.columnMap[index]]) === null || _engine$adaptiveClipp === void 0 ? void 0 : _engine$adaptiveClipp.size;
  const height = engine.adaptiveClippingController.rows.headerSizes[level];
  const isLeafLevel = level === engine.columnDepth - 1;
  const lineCount = engine.adaptiveClippingController.getColumnHeaderRowLineCount(level);
  const isWrappedSpanningHeader = !isLeafLevel && lineCount > 1;
  return /*#__PURE__*/React.createElement(PivotTableHeaderCell, {
    axisClippingResult: clippingResult.columns,
    index: index,
    level: level,
    getHeader: idx => engine.getColumnHeader(idx),
    showHierarchy: engine.visualization.showHierarchy,
    render: header => {
      const isSortable = isLeafLevel && header.span === 1 && engine.isSortable(index);
      const style = {
        cursor: isSortable ? 'pointer' : 'default',
        width,
        height,
        whiteSpace: isLeafLevel || isWrappedSpanningHeader ? 'pre-line' : 'nowrap'
      };

      /* The row has room for the label of a header with all its
       * columns in view. With some of them clipped the label needs
       * more lines, and these must not make the row any higher. */
      const labelStyle = isWrappedSpanningHeader ? {
        display: '-webkit-box',
        WebkitBoxOrient: 'vertical',
        WebkitLineClamp: lineCount,
        maxHeight: lineCount * engine.fontSize
      } : undefined;
      if (engine.options.fixColumnHeaders) {
        style.top = engine.adaptiveClippingController.getColumnHeaderRowOffset(level);
        // left value for the column header cells should be sum of row headers' width when engine.options.fixRowHeaders is true
        style.left = engine.options.fixRowHeaders ? engine.rowHeaderPixelWidth : 0;
      }
      return /*#__PURE__*/React.createElement(PivotTableCell, {
        isHeader: true,
        classes: [header.label && header.label !== 'Total' && header.label !== 'Subtotal' // TODO: Actually look up the column type!
        ? 'column-header' : 'empty-header', {
          'fixed-header': engine.options.fixColumnHeaders,
          'top-edge-header': level === 0
        }],
        colSpan: header.span,
        title: header.label,
        style: style,
        onClick: isSortable ? () => onSortByColumn(index) : undefined
      }, /*#__PURE__*/React.createElement(_JSXStyle, {
        id: cellStyle.__hash
      }, cellStyle), /*#__PURE__*/React.createElement("div", {
        className: `jsx-${cellStyle.__hash}` + " " + "column-header-inner"
      }, /*#__PURE__*/React.createElement("span", {
        "data-test": "visualization-column-header",
        style: {
          ...labelStyle,
          ...header.style
        },
        className: `jsx-${cellStyle.__hash}` + " " + "column-header-label"
      }, header.label), isSortable ? /*#__PURE__*/React.createElement(PivotTableSortIcon, {
        index: index,
        sortBy: sortBy
      }) : null));
    }
  });
};
PivotTableColumnHeaderCell.propTypes = {
  clippingResult: PropTypes.shape({
    columns: PropTypes.object.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired,
  level: PropTypes.number.isRequired,
  onSortByColumn: PropTypes.func.isRequired,
  sortBy: PropTypes.shape({
    column: PropTypes.number.isRequired,
    order: PropTypes.number.isRequired
  })
};
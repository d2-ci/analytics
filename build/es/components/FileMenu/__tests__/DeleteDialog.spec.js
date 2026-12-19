function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { DeleteDialog } from '../DeleteDialog.js';
describe('FileMenu - DeleteDialog component', () => {
  const props = {
    type: 'visualization',
    id: 'delete-test',
    onClose: jest.fn()
  };
  test('renders a Modal component', () => {
    render(/*#__PURE__*/React.createElement(DeleteDialog, props));
    const modalComponent = screen.getByTestId('file-menu-delete-modal');
    expect(modalComponent).toBeInTheDocument();
  });
  test('renders a ModalTitle containing the type prop', () => {
    render(/*#__PURE__*/React.createElement(DeleteDialog, props));
    const modalTitleComponent = screen.getByText(`Delete ${props.type}`);
    expect(modalTitleComponent).toBeInTheDocument();
  });
  test('uses the vis type for the label of an event visualization', () => {
    render(/*#__PURE__*/React.createElement(DeleteDialog, _extends({}, props, {
      type: "eventVisualization",
      visType: "PIVOT_TABLE"
    })));
    expect(screen.getByRole('heading')).toHaveTextContent('Delete pivot table');
    expect(screen.getByText('This pivot table and related interpretations will be deleted. Continue?')).toBeInTheDocument();
  });
  test('calls the onClose callback when the Cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(/*#__PURE__*/React.createElement(DeleteDialog, props));
    const cancelButton = screen.getByRole('button', {
      name: 'Cancel'
    });
    await user.click(cancelButton);
    expect(props.onClose).toHaveBeenCalledTimes(1);
  });
});
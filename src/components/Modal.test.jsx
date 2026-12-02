import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { ConfirmDialog, Modal } from './Modal';

function Opener({ confirm = false }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        New playlist
      </button>
      {confirm ? (
        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Delete it?"
          confirmLabel="Delete"
          onConfirm={() => setOpen(false)}
        >
          Gone for good.
        </ConfirmDialog>
      ) : (
        <Modal open={open} onOpenChange={setOpen} title="New playlist">
          <input aria-label="Name" />
        </Modal>
      )}
    </>
  );
}

describe('Modal focus', () => {
  it('gives focus back to the button that opened it when Esc closes it', async () => {
    const user = userEvent.setup();
    render(<Opener />);
    await user.click(screen.getByRole('button', { name: 'New playlist' }));
    expect(await screen.findByRole('dialog', { name: 'New playlist' })).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New playlist' })).toHaveFocus();
  });

  it('does the same for a confirmation', async () => {
    const user = userEvent.setup();
    render(<Opener confirm />);
    await user.click(screen.getByRole('button', { name: 'New playlist' }));
    expect(await screen.findByRole('alertdialog', { name: 'Delete it?' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'New playlist' })).toHaveFocus();
  });
});

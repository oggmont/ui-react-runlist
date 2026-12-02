import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { LoginPromptDialog } from './LoginPromptDialog';

/** Like FavoritesProvider: the dialog's state lives above the routes and survives navigation. */
function Shell({ children }) {
  const [open, setOpen] = useState(true);
  return (
    <>
      {children}
      <LoginPromptDialog open={open} onOpenChange={setOpen} />
    </>
  );
}

function renderAt(path) {
  const router = createMemoryRouter(
    [
      {
        path: '/playlists/:id',
        element: (
          <Shell>
            <h1>Road Trip</h1>
          </Shell>
        ),
      },
      {
        path: '/login',
        element: (
          <Shell>
            <h1>Log in</h1>
          </Shell>
        ),
      },
      {
        path: '/signup',
        element: (
          <Shell>
            <h1>Sign up</h1>
          </Shell>
        ),
      },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return { router, user: userEvent.setup() };
}

describe('Log in to favorite playlists', () => {
  it.each([
    ['Log in', '/login'],
    ['Sign up', '/signup'],
  ])('closes when %s takes you to another page', async (link, path) => {
    const { router, user } = renderAt('/playlists/20');
    await user.click(await screen.findByRole('link', { name: link }));
    expect(router.state.location.pathname).toBe(path);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

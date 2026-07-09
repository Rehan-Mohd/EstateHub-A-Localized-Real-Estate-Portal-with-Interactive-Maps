import { describe, it, expect, vi, beforeEach } from 'vitest';
import { favoritesController } from './favorites.controller.js';
import { favoritesService } from '../services/favorites.service.js';

vi.mock('../services/favorites.service.js', () => ({
  favoritesService: {
    list: vi.fn(),
    toggle: vi.fn(),
  },
}));

describe('favoritesController.toggle', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('passes the property id and current user to the service', async () => {
    favoritesService.toggle.mockResolvedValue({ id: 'fav-1' });

    const req = { params: { propertyId: 'prop-1' }, user: { id: 'user-1' } };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await favoritesController.toggle(req, res, next);

    expect(favoritesService.toggle).toHaveBeenCalledWith('prop-1', 'user-1');
  });
});

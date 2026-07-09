import { describe, it, expect, vi, beforeEach } from 'vitest';
import { propertiesController } from './properties.controller.js';
import { propertiesService } from '../services/properties.service.js';

vi.mock('../services/properties.service.js', () => ({
  propertiesService: {
    create: vi.fn(),
    list: vi.fn(),
    getById: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  },
}));

describe('propertiesController', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('passes uploaded files to the property service', async () => {
    const mockProperty = { id: '123' };
    propertiesService.create.mockResolvedValue(mockProperty);

    const req = {
      body: { title: 'Nice home' },
      files: [{ originalname: 'a.jpg' }],
      user: { id: 'user-1' },
    };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await propertiesController.create(req, res, next);

    expect(propertiesService.create).toHaveBeenCalledWith(
      { title: 'Nice home', images: req.files },
      'user-1'
    );
  });

  it('passes list filters to the property service', async () => {
    propertiesService.list.mockResolvedValue([]);

    const req = {
      query: { search: 'villa', propertyType: 'VILLA', minPrice: '200000' },
    };
    const res = { status: vi.fn().mockReturnThis(), json: vi.fn() };
    const next = vi.fn();

    await propertiesController.list(req, res, next);

    expect(propertiesService.list).toHaveBeenCalledWith(req.query);
  });
});

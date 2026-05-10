import { NextResponse } from 'next/server';
import { stations } from '@/lib/data';
import logger from '@/lib/logger';

/** Допустимі поля для сортування */
const VALID_SORT_FIELDS = ['name', 'region', 'type'] as const;
type SortField = typeof VALID_SORT_FIELDS[number];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  logger.info({ params: Object.fromEntries(searchParams) }, 'GET /api/stations');
  // --- Валідація параметрів пагінації ---
  try {
  const rawPage = searchParams.get('page') ?? '1';
  const rawLimit = searchParams.get('limit') ?? '10';
  const page = parseInt(rawPage);
  const limit = parseInt(rawLimit);

  if (isNaN(page) || page < 1) {
    return NextResponse.json(
      { message: 'Параметр page має бути цілим числом >= 1', code: 400 },
      { status: 400 }
    );
  }
  if (isNaN(limit) || limit < 1 || limit > 100) {
    return NextResponse.json(
      { message: 'Параметр limit має бути цілим числом від 1 до 100', code: 400 },
      { status: 400 }
    );
  }

  // --- Валідація фільтра по типу ---
  const typeFilter = searchParams.get('type');
  const VALID_TYPES = ['urban', 'industrial', 'rural'];
  if (typeFilter && !VALID_TYPES.includes(typeFilter)) {
    return NextResponse.json(
      { message: `Невідомий тип станції. Допустимі: ${VALID_TYPES.join(', ')}`, code: 400 },
      { status: 400 }
    );
  }

  // --- Валідація сортування ---
  const sortBy = searchParams.get('sortBy') as SortField | null;
  const sortOrder = searchParams.get('sortOrder') ?? 'asc';

  if (sortBy && !VALID_SORT_FIELDS.includes(sortBy)) {
    return NextResponse.json(
      { message: `Невідоме поле сортування. Допустимі: ${VALID_SORT_FIELDS.join(', ')}`, code: 400 },
      { status: 400 }
    );
  }
  if (!['asc', 'desc'].includes(sortOrder)) {
    return NextResponse.json(
      { message: 'Параметр sortOrder має бути "asc" або "desc"', code: 400 },
      { status: 400 }
    );
  }

  // --- Фільтрація ---
  let result = typeFilter
    ? stations.filter(s => s.type === typeFilter)
    : [...stations];

  // --- Сортування ---
  if (sortBy) {
    result.sort((a, b) => {
      const valA = a[sortBy];
      const valB = b[sortBy];
      const cmp = valA.localeCompare(valB, 'uk');
      return sortOrder === 'asc' ? cmp : -cmp;
    });
  }

  // --- Пагінація ---
  const total = result.length;
  const totalPages = Math.ceil(total / limit);
  const offset = (page - 1) * limit;
  const paginated = result.slice(offset, offset + limit);

  if (page > totalPages && total > 0) {
    return NextResponse.json(
      { message: `Сторінка ${page} не існує. Всього сторінок: ${totalPages}`, code: 400 },
      { status: 400 }
    );
  }

  logger.debug({ count: paginated.length }, 'Stations fetched successfully');
  return NextResponse.json({
    data: paginated,
    pagination: {
      page,
      limit,
      total,
      totalPages,
    },
  });
  }
  catch (err) {
    logger.error({ err }, 'Failed to fetch stations');
    return NextResponse.json({ message: 'Internal server error', code: 500 }, { status: 500 });
  }
}
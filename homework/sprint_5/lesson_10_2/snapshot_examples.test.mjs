import { buildUser, formatDate, renderBadge, renderCard, renderList } from './snapshot_examples.js';

describe('formatDate', () => {
  test('formatDate with toMatchSnapshot', () => {
    const result = formatDate(new Date('2021-01-08'));
    expect(result).toMatchSnapshot();
  });
});

describe('renderBadge with toMatchInlineSnapshot', () => {
  test('renders with toMatchInlineSnapshot', () => {
    const badge = renderBadge('Apple');
    expect(badge).toMatchInlineSnapshot(`"<span class="badge badge--info">Apple</span>"`);
  });
});

describe('buildUser with toMatchSnapshot с property matchers', () => {
  test('buildUser with toMatchSnapshot с property matchers', () => {
    const user = buildUser('Anna');
    expect(user).toMatchSnapshot({
      id: expect.any(Number),
      createdAt: expect.any(Date),
    });
  });
});

describe('renderList with toMatchSnapshot', () => {
  test('renders list', () => {
    const items = ['apple', 'banana', 'cherry'];
    const result = renderList(items);
    expect(result).toMatchSnapshot();
  });
});

describe('renderCard with toMatchSnapshot', () => {
  test('renders card', () => {
    const user = {
      id: 123,
      name: 'Anna',
      createdAt: '2021-01-08',
      meta: {
        role: 'customer',
        tags: ['premium'],
      },
    };

    expect(renderCard(user)).toMatchSnapshot();
  });
});

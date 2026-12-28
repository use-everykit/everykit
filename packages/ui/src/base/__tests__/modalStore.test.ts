import { createModalStore } from '../modalStore';

const namesOf = (store: ReturnType<typeof createModalStore>): readonly string[] =>
  store.open().map(({ id }) => id);

describe('createModalStore', () => {
  it('puts the newest modal on top', () => {
    const store = createModalStore();
    store.show('sheet', 'Sort by');
    store.show('question', 'Delete this pot?');

    expect(namesOf(store)).toEqual(['sheet', 'question']);
  });

  it('keeps a modal in its place when its content changes', () => {
    const store = createModalStore();
    store.show('sheet', 'Sort by');
    store.show('question', 'Delete this pot?');
    store.show('sheet', 'Filter');

    expect(store.open()).toEqual([
      { id: 'sheet', content: 'Filter' },
      { id: 'question', content: 'Delete this pot?' },
    ]);
  });

  it('tells its listeners only about real changes', () => {
    const store = createModalStore();
    const listener = jest.fn<void, []>();
    const stop = store.subscribe(listener);

    store.remove('sheet');
    expect(listener).not.toHaveBeenCalled();

    store.show('sheet', 'Sort by');
    store.remove('sheet');
    expect(listener).toHaveBeenCalledTimes(2);

    stop();
    store.show('sheet', 'Sort by');
    expect(listener).toHaveBeenCalledTimes(2);
  });
});

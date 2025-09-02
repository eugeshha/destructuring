import { extractSpecialAttacks } from './index.js';

describe('extractSpecialAttacks', () => {
  test('should extract special attacks with all properties', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      }
    ]);
  });

  test('should set default description when missing', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });

  test('should handle mixed special attacks with and without descriptions', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: 'Двойной выстрел наносит двойной урон'
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://...'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Двойной выстрел наносит двойной урон'
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });

  test('should handle empty special array', () => {
    const character = {
      name: 'Лучник',
      special: []
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([]);
  });

  test('should handle missing special property', () => {
    const character = {
      name: 'Лучник'
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([]);
  });

  test('should handle special with undefined description', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: undefined
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });

  test('should handle special with null description', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: null
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: 'Описание недоступно'
      }
    ]);
  });

  test('should handle special with empty string description', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://...',
          description: ''
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://...',
        description: ''
      }
    ]);
  });

  test('should handle multiple special attacks', () => {
    const character = {
      name: 'Лучник',
      special: [
        {
          id: 1,
          name: 'Атака 1',
          icon: 'icon1',
          description: 'Описание 1'
        },
        {
          id: 2,
          name: 'Атака 2',
          icon: 'icon2'
        },
        {
          id: 3,
          name: 'Атака 3',
          icon: 'icon3',
          description: 'Описание 3'
        }
      ]
    };

    const result = extractSpecialAttacks(character);

    expect(result).toEqual([
      {
        id: 1,
        name: 'Атака 1',
        icon: 'icon1',
        description: 'Описание 1'
      },
      {
        id: 2,
        name: 'Атака 2',
        icon: 'icon2',
        description: 'Описание недоступно'
      },
      {
        id: 3,
        name: 'Атака 3',
        icon: 'icon3',
        description: 'Описание 3'
      }
    ]);
  });
});

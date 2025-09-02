/**
 * Извлекает массив специальных атак из объекта персонажа
 * @param {Object} character - объект персонажа с полем special
 * @returns {Array} - массив объектов с полями id, name, description, icon
 */
export function extractSpecialAttacks({ special = [] }) {
  return special.map(({ id, name, icon, description }) => ({
    id,
    name,
    icon,
    description: description ?? 'Описание недоступно',
  }));
}

// Демонстрация работы функции
console.log('Destructuring Demo');

const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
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
      // описание "засекречено"
    }
  ]	
};

const result = extractSpecialAttacks(character);
console.log('Original character:', character);
console.log('Extracted special attacks:', result);

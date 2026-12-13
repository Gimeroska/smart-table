export function initFiltering(elements) {
	const updateIndexes = (elements, indexes) => {
		Object.keys(indexes).forEach((elementName) => {
			elements[elementName].append(...Object.values(indexes[elementName]).map(name => {
				const el = document.createElement('option');
				el.textContent = name;
				el.value = name;
				return el;
			}))
		})
  }

	const applyFiltering = (query, state, action) => {
		// @todo: #4.2 — обработать очистку поля
		if (action && action.name === "clear") {
		  const field = action.dataset.field;              // имя поля из data-field кнопки
		  const input = action.parentElement.querySelector("input"); // поле рядом с кнопкой
		  input.value = "";                                // сбрасываем value в DOM
		  state[field] = "";                               // и соответствующее поле в state
		}

		const filter = {};
    Object.keys(elements).forEach(key => {
      if (elements[key]) {
        if (['INPUT', 'SELECT'].includes(elements[key].tagName) && elements[key].value) { // ищем поля ввода в фильтре с непустыми данными
          filter[`filter[${elements[key].name}]`] = elements[key].value; // чтобы сформировать в query вложенный объект фильтра
        }
      }
    })
		return Object.keys(filter).length ? Object.assign({}, query, filter) : query; // если в фильтре что-то добавилось, применим к запросу
	}

	return {
    updateIndexes,
    applyFiltering
  }
}

/*	// @todo: #4.1 — заполнить выпадающие списки опциями
	Object.keys(indexes) // Получаем ключи из объекта
		.forEach((elementName) => {
			// Перебираем по именам
			elements[elementName].append(
				// в каждый элемент добавляем опции
				...Object.values(indexes[elementName]) // формируем массив имён, значений опций
					.map((name) => {
						// используйте name как значение и текстовое содержимое
            const option = document.createElement("option")
            option.value = name
            option.textContent = name
            return option;
					}),
			);
		});



		// @todo: #4.5 — отфильтровать данные используя компаратор
		if (state.totalFrom !== undefined || state.totalTo !== undefined) {
			state.total = [state.totalFrom, state.totalTo];
		}

    return data.filter(row => compare(row, state));
	*/

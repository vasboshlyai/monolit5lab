// Лабораторная работа №5 - обработка формы заявки

// ищем форму на странице через document.forms
var form = document.forms[0];

if (form) {
    // вешаем обработчик на отправку формы
    form.addEventListener('submit', function (event) {
        // отменяем перезагрузку страницы
        event.preventDefault();

        // собираем данные формы
        var formData = new FormData(form);
        var name = formData.get('name').trim();
        var email = formData.get('email').trim();
        var phone = formData.get('phone').trim();
        var projectType = formData.get('projectType');
        var message = formData.get('message').trim();

        // выводим данные в консоль
        console.log('Данные формы:');
        for (var pair of formData.entries()) {
            console.log(pair[0] + ': ' + pair[1]);
        }

        // проверяем данные, при ошибке показываем окно с ошибкой
        var phoneDigits = phone.replace(/\D/g, '');
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        var error = '';

        if (name.length < 2) {
            error = 'Имя должно быть не короче 2 символов.';
        } else if (!emailPattern.test(email)) {
            error = 'Введите корректную электронную почту.';
        } else if (phoneDigits.length < 10 || phoneDigits.length > 11) {
            error = 'Телефон должен содержать 10-11 цифр.';
        } else if (message.length < 10) {
            error = 'Опишите задачу подробнее (не менее 10 символов).';
        }

        if (error !== '') {
            Swal.fire({
                icon: 'error',
                title: 'Ошибка',
                text: error,
                confirmButtonColor: '#f2b632'
            });
            return;
        }

        // всё хорошо - показываем сообщение об успехе
        Swal.fire({
            icon: 'success',
            title: 'Заявка отправлена',
            text: name + ', мы свяжемся с вами по поводу проекта (' + projectType + ').',
            confirmButtonColor: '#f2b632'
        });
        form.reset();
    });
}

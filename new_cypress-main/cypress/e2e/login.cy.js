import * as data from "../helpers/default_data.json"
import * as main_page from "../locators/main_page.json"
import * as result_page from "../locators/result_page.json"
import * as recovery_password_page from "../locators/recovery_password_page.json"

describe ('Проверка авторизации', function () { //название спека (коллекции тестов)
    
    beforeEach ('Начало теста', function () {
        cy.visit ('/'); // зашли на сайт
        cy.get(main_page.forgot_pass_btn).should('have.css', 'color', 'rgb(0, 85, 152)'); // проверка, что есть кнопка "забыли пароль" нужного цвета
        });
    
    afterEach ('Конец теста', function () {
        cy.get(result_page.close).should('be.visible'); // есть крестик и он виден пользователю
    }) 
    it ('Верный логин и верный пароль', function () { //через it указали первый автотест
        cy.get(main_page.email).type (data.login); // нашли поле логин и ввели верный логин
        cy.get(main_page.password).type (data.password); // нашли поле пароль и ввели верный пароль
        cy.get(main_page.login_button).click(); // нашли кнопку "войти" и кликнули
        
        cy.get(result_page.title).contains ('Авторизация прошла успешно'); // после успешной авторизации есть сообщение и оно совпадает с нужным
        cy.get(result_page.title).should('be.visible'); // это сообщение видно пользователю 
    })

    it ('Верный логин и неверный пароль', function () { //через it указали первый автотест
        cy.get(main_page.email).type (data.login); // нашли поле логин и ввели верный логин
        cy.get(main_page.password).type ('qa_one_love7'); // нашли поле пароль и ввели неверный пароль
        cy.get(main_page.login_button).click(); // нашли кнопку "войти" и кликнули
        
        cy.get(result_page.title).contains ('Такого логина или пароля нет'); // после неуспешной авторизации есть сообщение и оно совпадает с нужным
        cy.get(result_page.title).should('be.visible'); // это сообщение видно пользователю 
    })

    it ('Логин без @ и верный пароль', function () { //через it указали второй автотест
        cy.get(main_page.email).type ('germandolnikov.ru'); // нашли поле логин и логин без @
        cy.get(main_page.password).type (data.password); // нашли поле пароль и ввели верный пароль
        cy.get(main_page.login_button).click(); // нашли кнопку "войти" и кликнули
        
        cy.get(result_page.title).contains ('Нужно исправить проблему валидации'); // после неуспешной авторизации есть сообщение и оно совпадает с нужным
        cy.get(result_page.title).should('be.visible'); // это сообщение видно пользователю 
    })

    it ('Проверка восстановления пароля', function () { //через it указали четвертый автотест
        cy.wait(5000); //подождать 5 сек

        cy.get(main_page.forgot_pass_btn).click(); // нашли кнопку "забыли пароль" и кликнули
        cy.get(recovery_password_page.title).contains ('Восстановите пароль'); // после нажатия на кнопку есть надпись и она совпадает с нужной
        cy.get(recovery_password_page.title).should('be.visible'); // эта надпись видна пользователю 
        cy.get(recovery_password_page.close).should('be.visible'); // есть крестик и он виден пользователю

        cy.get(recovery_password_page.email).type (data.login); //нашли поле для ввода почты и ввели верную почту
        cy.get(recovery_password_page.send_button).click (); //нашли кнопку отправить код и кликнули

        cy.get(result_page.title).contains ('Успешно отправили пароль на e-mail'); //после нажатия на кнопку, есть сообщение и оно совпадает с нужным
        cy.get(result_page.title).should('be.visible'); // это сообщение видно пользователю 
    })
})
sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"demoui/test/integration/pages/BooksList",
	"demoui/test/integration/pages/BooksObjectPage",
	"demoui/test/integration/pages/AuthorsObjectPage"
], function (JourneyRunner, BooksList, BooksObjectPage, AuthorsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('demoui') + '/test/flp.html#app-preview',
        pages: {
			onTheBooksList: BooksList,
			onTheBooksObjectPage: BooksObjectPage,
			onTheAuthorsObjectPage: AuthorsObjectPage
        },
        async: true
    });

    return runner;
});


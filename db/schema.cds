namespace demo.db;

entity Books {
    key ID : Integer @odata.AutoIncrement;
    title  : String;
    description : String;
    author : Composition of  many Authors on author.books = $self; 
}

entity Authors {
    key ID : Integer;
    name : String;
    books : Association to Books;
}




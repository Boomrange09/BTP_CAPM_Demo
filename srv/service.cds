using { demo.db as db } from '../db/schema';

service DEMOSRV {
   
    @odata.draft.enabled
    entity Books as projection on db.Books;
   
    entity Authors as projection on db.Authors;
}
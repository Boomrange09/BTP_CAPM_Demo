const cds = require('@sap/cds')
const { INSERT, SELECT } = require('@sap/cds/lib/ql/cds-ql')

module.exports = class DEMOSRV extends cds.ApplicationService { init() {

  const { Books , Authors} = cds.entities('DEMOSRV')

  this.before ('CREATE', Books, async (req) => {
    const {ID} = req.data

    const exists = await SELECT.one.from(Books).where({ID});

    if(exists){
      req.error(400, `Book with ID ${ID} already exists`)
    }
  })

  this.before ('CREATE', Authors, async (req) => {
    const bookID = req.data.books_ID;

    const result = await SELECT.one.from(Authors).columns(ID).where({books_ID: bookID});

    const nextID = (result?.ID || 0 ) + 1;

    req.data.ID = nextID;
  })
  // this.after ('READ', Books, async (books, req) => {
  //   console.log('After READ Books', books)
  // })
  // this.on('CREATE', Books, (req) => {
   
  // })


  return super.init()
}}

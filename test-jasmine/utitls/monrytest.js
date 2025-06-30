import { formatcurrency } from "../../scripts/utils/many.js";

describe('test suite : format currency', ()=>{
    it('converts cents into dollars',()=>{
        expect(formatcurrency(2095)).toEqual('20.95');
    });
    it('works wtth zero',()=>{
          expect(formatcurrency(0)).toEqual('0.00');
    });
    it('round to nearset',()=>{
          expect(formatcurrency(2000.5)).toEqual('20.01');

    })
})
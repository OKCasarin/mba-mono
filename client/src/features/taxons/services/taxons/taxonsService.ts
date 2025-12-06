import axios from "axios"
import { TaxonsServiceProps } from "./taxonsService.types";
import { stringifyParams } from "../../../../shared/stringifyParams";
import { Taxon } from "../../model/taxon";
import { BASE_URL } from "../../../../shared/constants";

const LIMIT = 500;

const taxonsService = {
  getTaxons: async ({ page }: TaxonsServiceProps): Promise<Array<Taxon>> => {
    const urlParams = {
      limit: LIMIT,
      offset: page * LIMIT,
    };
    
    try {
      const { data: { data } } = await axios.get(`${BASE_URL}taxons?${stringifyParams(urlParams)}`);

      return data;
    } catch (e) {
      throw e;
    }
  }
}

export default taxonsService;
import axios from "axios";
import { BASE_URL } from "../../../../shared/constants";
import { stringifyParams } from "../../../../shared/stringifyParams";
import { IndividualServiceProps } from "./individualService.types";
import { Individual } from "../../model/Inidividual";

const LIMIT = 50;

const individualService = {
  getIndividuals: async ({ page, personId, startDate, endDate }: IndividualServiceProps): Promise<Array<Individual>> => {
    const urlParams = {
      limit: LIMIT,
      offset: LIMIT * page,
      person: personId,
      date_min: startDate,
      date_max: endDate,
    }

    try {
      const { data: { data } } = await axios.get(`${BASE_URL}individuals?${stringifyParams(urlParams)}`);

      return data;
    } catch (e) {
      throw e;
    }
  }
}

export default individualService;
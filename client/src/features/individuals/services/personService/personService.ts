import axios from "axios";
import { PersonServiceProps } from "./personService.types";
import { BASE_URL } from "../../../../shared/constants";
import { stringifyParams } from "../../../../shared/stringifyParams";
import { Person } from "../../model/Person";

const LIMIT = 5;

const personService = {
  getPersons: async ({ search }: PersonServiceProps): Promise<Array<Person>> => {
    const urlParams = {
      limit: LIMIT,
      search,
    }

    try {
      const { data: { data } } = await axios.get(`${BASE_URL}persons?${stringifyParams(urlParams)}`);

      return data;
    } catch (e) {
      throw e;
    }
  }
}

export default personService;
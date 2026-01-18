import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import axios from "axios";

export interface IDoctor {
id?: number;
name: string;
specialty: string;
role: string;
image: string;
}

const fetchDoctors = async (): Promise<IDoctor[]> => {
const { data } = await axios.get<IDoctor[]>("/doctors.json");
return data;
};

export const useDoctors = (options?: UseQueryOptions<IDoctor[], Error>) => {
return useQuery<IDoctor[], Error>({
queryKey: ["doctors"],
queryFn: fetchDoctors,
...options,
});
};

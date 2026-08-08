import clientInstance from "./client";

export async function getRequest<T>(url: string) {
  const response = await clientInstance.get<T>(url);
  return response.data;
}

export async function postRequest<
  TResponse,
  TPayload
>(
  url: string,
  data: TPayload
): Promise<TResponse> {
  const response = await clientInstance.post<TResponse>(
    url,
    data
  );

  return response.data;
}

export async function putRequest<TPayload>(
  url: string,
  data: TPayload
) {
  const response = await clientInstance.put(url, data);
  return response.data;
}

export async function deleteRequest(url: string) {
  const response = await clientInstance.delete(url);
  return response.data;
}

export const apiService = {
  getRequest,
  postRequest,
  putRequest,
  deleteRequest,
};
import api from "./api";

const getMyPacks = async () => {

    const response = await api.get(
        "/user-packs/my-packs"
    );

    return response.data;
};


const consumeApi = async (userPackId) => {

    const response = await api.post(

        `/user-packs/consume/${userPackId}`
    );

    return response.data;
};

const dashboardService = {

    getMyPacks,

    consumeApi
};

export default dashboardService;
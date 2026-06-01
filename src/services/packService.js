import api from "./api";

const getAllPacks = async () => {

    const response = await api.get(
        "/packs"
    );

    return response.data;
};

const getPackById = async (id) => {

    const response = await api.get(
        `/packs/${id}`
    );

    return response.data;
};

const createPack = async (packData) => {

    const response = await api.post(
        "/packs",
        packData
    );

    return response.data;
};

const updatePack = async (
    id,
    updatedPack
) => {

    const response = await api.put(

        `/packs/${id}`,

        updatedPack
    );

    return response.data;
};

const deletePack = async (id) => {

    const response = await api.delete(
        `/packs/${id}`
    );

    return response.data;
};

const packService = {

    getAllPacks,

    getPackById,

    createPack,

    updatePack,

    deletePack
};

export default packService;
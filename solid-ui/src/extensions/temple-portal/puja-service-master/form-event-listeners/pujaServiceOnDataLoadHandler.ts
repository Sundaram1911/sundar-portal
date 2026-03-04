import { getSession, solidGet } from "@solidxai/core-ui";

const pujaServiceOnDataLoadHandler = async (event: any) => {
  const { formData } = event;

  const session: any = await getSession();
  const roles = session?.user?.roles || [];
  const userId = session?.user?.id;
  // Only for Religious Institution Admin
  if (!roles.includes("Religious Institution Admin")) {
    return {
      layoutChanged: false,
      dataChanged: false,
    };
  }

  // Only on create (no existing formData)
  if (!formData && userId) {
    const templeData = await fetchTempleData(userId);

    if (templeData?.temple) {
      return {
        layoutChanged: false,
        dataChanged: true,
        newFormData: {
          temple: templeData.temple,
        },
      };
    }
  }

  return {
    layoutChanged: false,
    dataChanged: false,
  };
};

const fetchTempleData = async (id: number) => {
  try {
     const response = await solidGet(`/temple-user/${id}`, {
      params: {
        populate: ['temple']
      },
    });
    return response?.data?.data;
  } catch (error: any) {
    console.error(
      "Error fetching temple user data:",
      error.response?.data || error.message
    );
    return null;
  }
};

export default pujaServiceOnDataLoadHandler;

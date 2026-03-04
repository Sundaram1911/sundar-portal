import { getSession, SolidViewLayoutManager } from "@solidxai/core-ui";

const templeOnFormLayoutLoadHandler = async (event: any) => {
  const { viewMetadata, formData, fieldsMetadata } = event;
  const session: any = await getSession();
  const roles = session?.user?.roles || [];
  const { status } = formData || {};

  // Init layout manager
  const layoutManager = new SolidViewLayoutManager(viewMetadata.layout);

  if (roles && roles.includes('Religious Institution Admin')) {
    layoutManager.updateNodeAttributes("templeName", { disabled: true });
    layoutManager.updateNodeAttributes("hostedPagePrefix", { disabled: true });
  }
  if (status === "InActive") {
    layoutManager.updateNodeAttributes("TempleActivateById", { visible: true });
    layoutManager.updateNodeAttributes("TempleDeactivateById", { visible: false });
  } else if (status === "Active") {
    layoutManager.updateNodeAttributes("TempleActivateById", { visible: false });
    layoutManager.updateNodeAttributes("TempleDeactivateById", { visible: true });
  }

  return {
    layoutChanged: true,
    dataChanged: false,
    newLayout: layoutManager.getLayout()
  };
};

export default templeOnFormLayoutLoadHandler;

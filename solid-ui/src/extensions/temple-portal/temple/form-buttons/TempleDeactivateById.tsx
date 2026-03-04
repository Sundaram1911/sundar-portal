import React, { useRef } from 'react';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { useDispatch } from 'react-redux';
import { closePopup } from "@solidxai/core-ui";
import { createSolidEntityApi, solidPost } from "@solidxai/core-ui";

const TempleDeactivateById = (action: any) => {
  const dispatch = useDispatch()
  const toast = useRef<Toast>(null);
  const [visible, setVisible] = React.useState(true);

  const entityApi = createSolidEntityApi("temple");
  const {
    usePatchUpdateSolidEntityMutation: usePatchUpdateAgreementyMutation,
  } = entityApi;

  const [
    patchAgreement,
  ] = usePatchUpdateAgreementyMutation();

  const showToast = (severity: 'success' | 'info' | 'warn' | 'error', summary: string, detail: string) => {
    toast.current?.show({ severity, summary, detail, life: 3000 });
  };

  const deactivateTemple = async () => {
    try {

      const response = await solidPost(`/temple/deactivate/${action?.params?.id}`, {});

      if (response.status === 201 || response.status === 200) {
        setTimeout(() => dispatch(closePopup()), 1000);
        //update status in table
        const result = await patchAgreement({
          id: action?.params?.id,
          data: {
            status: 'InActive'
          }
        }).unwrap();

        console.log(`invoked patch on temple: `);
        console.log(result);

        if (result.statusCode === 200) {
          dispatch(closePopup());
        }
        showToast('success', 'Success', 'Religious Institution Deactivated successfully.');
      }
    } catch (error) {
      console.error("Religious Institution DeActivation Error:", error);
      showToast('error', 'Error', 'Failed to activate temple.');
    }

  };

  const footerContent = (
    <div>
      <Button className='p-button p-component p-button-sm' label="Ok" icon="pi pi-check" onClick={deactivateTemple} />
      <Button className='bg-primary-reverse p-button p-component p-button-outlined p-button-sm' label="Cancel" icon="pi pi-times" onClick={() => dispatch(closePopup())} />
    </div>
  );

  return (
    <>
      <Toast ref={toast} />
      <Dialog
        header="Deactivate Religious Institution?"
        visible={visible}
        style={{ width: '30vw' }}
        modal
        onHide={() => dispatch(closePopup())}
        dismissableMask={false}
        footer={footerContent}
      >
        <div className="flex flex-column gap-4 ">
          <p className='m-0'>Clicking Ok below will Deactivate and host this Religious Institution, are you sure you want to continue?</p>
        </div>
      </Dialog>
    </>
  );
};

export default TempleDeactivateById;
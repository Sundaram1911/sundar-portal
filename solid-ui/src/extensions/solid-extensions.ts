
import { registerExtensionComponent, registerExtensionFunction } from "@solidxai/core-ui";
import TempleActivateById from "./temple-portal/temple/form-buttons/TempleActivateById";
import TempleDeactivateById from "./temple-portal/temple/form-buttons/TempleDeactivateById";
import createUserHandler from "./temple-portal/temple-user/form-event-listeners/createUserHandler";
import templeOnFormLayoutLoadHandler from "./temple-portal/temple/form-event-listeners/templeOnFormLayoutLoadHandler";
import pujaServiceOnDataLoadHandler from "./temple-portal/puja-service-master/form-event-listeners/pujaServiceOnDataLoadHandler";

// Module - temple-portal 

// - - - - - - - - - - - - - - - - - - - -
// Model - cause-event-master
// - - - - - - - - - - - - - - - - - - - -

// custom-widgets 

// form-buttons

// form-event-listeners (onFormLayoutLoad, onFormDataLoad, onFormLoad)

// list-buttons

// list-event-listeners (onListLoad, onBeforeListDataLoad)

// row-buttons



// - - - - - - - - - - - - - - - - - - - -
// Model - puja-service-master
// - - - - - - - - - - - - - - - - - - - -

// custom-widgets 

// form-buttons

// form-event-listeners (onFormLayoutLoad, onFormDataLoad, onFormLoad)
registerExtensionFunction("pujaServiceOnDataLoadHandler", pujaServiceOnDataLoadHandler);

// list-buttons

// list-event-listeners (onListLoad, onBeforeListDataLoad)

// row-buttons



// - - - - - - - - - - - - - - - - - - - -
// Model - temple
// - - - - - - - - - - - - - - - - - - - -

// custom-widgets 

// form-buttons
registerExtensionComponent("TempleActivateById", TempleActivateById);
registerExtensionComponent("TempleDeactivateById", TempleDeactivateById);

// form-event-listeners (onFormLayoutLoad, onFormDataLoad, onFormLoad)
registerExtensionFunction("templeOnFormLayoutLoadHandler", templeOnFormLayoutLoadHandler);

// list-buttons

// list-event-listeners (onListLoad, onBeforeListDataLoad)

// row-buttons


// - - - - - - - - - - - - - - - - - - - -
// Model - temple-user
// - - - - - - - - - - - - - - - - - - - -

// custom-widgets 

// form-buttons

// form-event-listeners (onFormLayoutLoad, onFormDataLoad, onFormLoad, onFieldChange)
registerExtensionFunction("createUserHandler", createUserHandler);

// list-buttons

// list-event-listeners (onListLoad, onBeforeListDataLoad)

// row-buttons

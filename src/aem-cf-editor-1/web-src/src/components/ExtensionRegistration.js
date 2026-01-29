/*
 * <license header>
 */

import { Text } from "@adobe/react-spectrum";
import { register } from "@adobe/uix-guest";
import { extensionId } from "./Constants";

function ExtensionRegistration() {
  const init = async () => {
    const guestConnection = await register({
      id: extensionId,
      methods: {

        rte: {

          getCustomButtons: () => ([
             // @todo YOUR RTE TOOLBAR BUTTONS DECLARATION SHOULD BE HERE
             {
               id: "rte-my-1",
               tooltip: "My Extension For RTE",
               icon: 'Airplane',
               onClick: (state) => {
                 return [{
                   type: "replaceContent",
                   value: state.html + "<p> some new HTML </p>"
                 }];
               },
             },
          ]),
        }
      }
    });
  };
  init().catch(console.error);

  return <Text>IFrame for integration with Host (AEM)...</Text>;
}

export default ExtensionRegistration;

# Table Wrapper
TableWrapper is a reusable component that can be used to display data in a tabular format. It provides functionality such as pagination, search, and the ability to change the number of rows displayed per page.



## Usage
To use this component, import it into your component and call it with tablewrapperHook in Utils with your url . The Component will return TableView Component
where we will pass the variable ,methods acoordingly. A reference for the implemnetation is created as follows


```sh
import { FC } from "react";
import { useIntl } from "react-intl";
import TableWrapper from "../../../components/TableWrapper/TableWrapper";
import useTableWrappperConfig from "../../../utils/Customhooks/tableWrapper/tablewrapperhook";

const UserManagementWrapper: FC = () => {
  const Base_Url = process.env.REACT_APP_API_URL;
  const {  config } = useTableWrappperConfig(`${Base_Url}/usermanagement`);
  const intl = useIntl();

  return (
    <>
      <TableWrapper config={config} />
    </>
  );
};

export { UserManagementWrapper };

```



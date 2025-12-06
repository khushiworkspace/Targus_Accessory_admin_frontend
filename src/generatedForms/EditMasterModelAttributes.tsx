import React from "react";

interface Attribute {
  attributeName: string;
  value: string | null;
}

interface EditMasterModelAttributesProps {
  isEdit: boolean;
  masterData?: any;
//   selectedProductName: string;
  // attributes: Attribute[];
}

const EditMasterModelAttributes: React.FC<EditMasterModelAttributesProps> = ({
  isEdit,
  masterData,
//   selectedProductName,
  // attributes,
}) => {
  // Extract attributes from masterData.product
  const attributes = masterData?.product?.attributes || [];

  return (
    <div className="card mt-5 mb-5" style={{ marginTop: "80px" }}>
      <div className="card-header">
        <h6 className="card-title fs-5">Master Model Attributes</h6>
      </div>
      <div className="card-body p-3">
        <div style={{ overflowX: "auto" }}>
          <table className="table p-3 mb-0">
            <thead>
              <tr>
                <th style={{ whiteSpace: "nowrap" }}>
                  <h5 className="fw-bolder mb-3">Product Name</h5>
                </th>
                {attributes.length > 0 ? (
                  attributes.map((attribute: Attribute, index: number) => (
                    <th key={index} style={{ whiteSpace: "nowrap" }}>
                      <h5 className="fw-bolder mb-3">
                        {attribute.attributeName || "..."}
                      </h5>
                    </th>
                  ))
                ) : (
                  <th className="text-center">
                    <h5 className="fw-bolder mb-3">No Attributes Available</h5>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ minWidth: "250px", wordWrap: "break-word" }}>
                  <h5 className="fw-bolder mb-3">
                    {
                       masterData.product.displayName || masterData.product.productName
                    }
                  </h5>
                </td>
                {attributes.length > 0 ? (
                  attributes.map((attribute: Attribute, index: number) => (
                    <td key={index} style={{ whiteSpace: "nowrap" }}>
                      <div className="d-flex alt-value cursor-pointer">
                        {attribute.value !== null && attribute.value !== undefined
                          ? attribute.value
                          : "..."}
                      </div>
                    </td>
                  ))
                ) : (
                  <td className="text-center py-4">
                    <p className="text-muted">
                      No master model selected or no attributes available.
                    </p>
                  </td>
                )}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EditMasterModelAttributes;

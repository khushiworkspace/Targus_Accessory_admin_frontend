import React, { useEffect, useState } from "react";
import { useCallback } from "react";
import { TOptionType } from "../../../types/CustomSelect";
import Multiselect from "multiselect-react-dropdown";
import CustomArrow from "../../../utils/CustomStyleComponent/ArrowComponent";
import CustomCrossButton from "../../../utils/CustomStyleComponent/CrossButtonComponent";
import { toast } from "react-toastify";
import { TAccessoryCompatiblityProps } from "../../../types/Filters/AccessoryCompatibilty";
import { getProduct } from "../../../generatedRequest/product";
import CustomTooltip from "../../../utils/CustomStyleComponent/TooltipComponent";
import "../../../app/pages/Units/UnitsForm.css";

const AccessoryCompatibiltyFilter = ({
  onAccessoryCompatibilityFilterChange,
  currentAccessoryCompatibilityFilter,
}: TAccessoryCompatiblityProps) => {
  const [allProducts, setAllProducts] = useState([]);


  const style = {
    multiSelectContainer: {
      minheight: "44px",

      border: "1px solid var(--bs-gray-100)",

      // styles for the multiselect container
    },
    searchBox: {
      minheight: "44px",
      fontWeight: "500",
      minwidth: "40px",
      maxwidth: "40px",
      height: "44px",
      display: "flex",
      alignItems: "center",
      width: "170px",

      // styles for the search wrapper
    },
    chips: {
      // To change css chips(Selected options)
      marginBottom: "0",
    },
  };

  useEffect(() => {
    const fn = async () => {
      try {
        const response = await getProduct();
        if (response.data.status) {
          setAllProducts(response.data.data.data);
        } else {
          toast.error("Something went wrong");
        }
      } catch (error) {
        toast.error("Network Error");
      } finally {
      }
    };
    fn();
  }, []);

  const handleAccessoryCompatibilityFilter = useCallback((data: any) => {
    onAccessoryCompatibilityFilterChange(data);
  }, []);

  return (
    <Multiselect
      options={allProducts}
      displayValue="productName"
      placeholder="Select Product"
      style={style}
      showArrow={true}
      hidePlaceholder={true}
      selectionLimit={1}
      singleSelect={true}
      customArrow={<CustomArrow />}
      customCloseIcon={<CustomCrossButton />}
      avoidHighlightFirstOption={true}
      showCheckbox={true}
      onSelect={handleAccessoryCompatibilityFilter}
      onRemove={handleAccessoryCompatibilityFilter}
      selectedValueDecorator={(value: string, option: any) => {
        return <CustomTooltip value={value} option={option} />;
      }}
    />
  );
};

export default React.memo(AccessoryCompatibiltyFilter);

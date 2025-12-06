import React from 'react'

type TTabsProps = {
    tabs: string[];
    handleSeletedTab: (e: number) => void;
    selectedTab: number;
}

const Tabs = ({ tabs, handleSeletedTab, selectedTab }: TTabsProps) => {
    let _className = `nav-link text-active-primary cursor-pointer me-6`;
    return (
        <div className="d-flex overflow-auto h-55px">
            <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap">
                {tabs.map((tab: string, index:number) => {
                    return <li key={tab+index} className="nav-item">
                        <span className={selectedTab === index ? ` active ${_className} ` : ` ${_className} `} onClick={() => handleSeletedTab(index)}>{tab}</span>
                    </li>
                })}
            </ul>
        </div>
    )
}

export default Tabs


import React, { useState } from 'react'
import { staticFields, opertorlabels } from "./FieldData";
import { QueryGroup, createGroup } from  "./GroupData"
import { styles } from './style';


const QueryBuilder = () => {

    console.log(staticFields, opertorlabels, "fieldMappingData");
    
    const [query, setQuery] = useState(createGroup());

    const updateRootGroup = (groupId, key, value) => {
        setQuery({ ...query, [key]: value });
    };

    return (
        <div style={styles.body}>
            <div style={styles.container} >
                <div style={styles.header}>
                    <h4>Query Builder </h4>
                </div>
                <div style={styles.grid}>
                    <div style={{ padding: 16, border: "1px solid #ccc", borderRadius: 8 }}>
                        <QueryGroup
                            group={query}
                            updateGroup={updateRootGroup}
                            removeGroup={() => {}}
                            isRoot={true}
                        />
                    </div>

                    <div style={styles.contentBox}>
                        <h4 style={styles.h2}>JSON Output:</h4>

                        <pre style={styles.jsonBox}>
                            {JSON.stringify(query, null, 2)}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QueryBuilder;



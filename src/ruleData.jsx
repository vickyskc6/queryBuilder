import React from 'react'
import { staticFields, opertorlabels } from "./FieldData";
import { styles } from './style';


export const RuleData = ({ rule, index, updateRule, removeRule, removeRow }) => {

    const fieldList = staticFields.find(field => field.name === rule.field);
    console.log(fieldList, "fieldList")

    const handleInputChange = (event) => {
        const newValue = event.target.type === 'checkbox'
            ? event.target.checked
            : event.target.value;
        console.log(newValue, "handleInputChange")
        updateRule(rule.id, 'value', newValue);
    }
    return (
        <div style={styles.ruleBox}>
            <span>{index + 1}</span>
            <div>
                <select
                    value={rule.field}
                    onChange={(e) => updateRule(rule.id, "field", e.target.value)}
                    style={styles.Dropdown}
                >
                    {
                        staticFields.map(drop => (
                            <option key={drop.name} value={drop.name}>
                                {drop.name}</option>))
                    }
                </select>
            </div>
            <div>
                <select
                    value={rule.operator}
                    onChange={(e) => updateRule(rule.id, "operator", e.target.value)}
                    style={styles.Dropdown}
                >
                    {
                        fieldList && fieldList.operators.map((item, index) =>
                        (<option key={index + 1}
                            value={item}>{opertorlabels[item]}</option>))
                    }
                </select>
            </div>
            <div>
                {fieldList?.type === "string" && (
                    <input style={styles.input}
                        type="text"
                        onChange={handleInputChange}
                        value={rule.value} />
                )}
            </div>

            <div>
                {fieldList?.type === "number" && (
                    <input style={styles.input}
                        type="number"
                        onChange={handleInputChange}
                        value={rule.value} />
                )}
            </div>

            <div>
                {fieldList?.type === "date" && (
                    <input style={styles.input}
                        type="date"
                        onChange={handleInputChange}
                        value={rule.value} />
                )}
            </div>

            <div>
                {fieldList?.type === "boolean" && (
                    <label style={styles.checkboxLabel}>
                        <input style={styles.checkbox}
                            type="checkbox"
                            onChange={handleInputChange}
                            checked={rule.value} />
                        <span>{rule.value ? "True" : "False"}</span>
                    </label>
                )}
            </div>
            {removeRow && (
                <button
                    onClick={() => removeRule(rule.id)}
                    style={styles.removeButton}
                    title="Remove this rule"
                >
                    ✕
                </button>
            )}
        </div>
    )
}


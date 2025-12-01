import React from 'react';
import { staticFields } from "./FieldData";
import { RuleData } from './ruleData';
import { styles } from './style';
import { v4 as uniqueId } from 'uuid';

const createRule = () => ({
  id: uniqueId(),
  field: 'firstName',
  operator: 'equals',
  value: ''
});

const createGroup = () => ({
  id: uniqueId(),
  combinator: 'and',
  rules: [createRule()]
});

export const QueryGroup = ({ group, updateGroup, removeGroup, isData }) => {
  
  const addRule = () => {
    const newRules = [...group.rules, createRule()];
    console.log(newRules,"addRule");
    
    updateGroup(group.id, 'rules', newRules);
  };

  const addGroup = () => {
    const newRules = [...group.rules, createGroup()];
    console.log(newRules,"addGroup..");
    
    updateGroup(group.id, 'rules', newRules);
  };

  const removeItem = (itemId) => {
    const newRules = group.rules.filter(item => item.id !== itemId);
    console.log(newRules,"removeItem");
    
    updateGroup(group.id, 'rules', newRules);
  };

  const updateRule = (ruleId, key, value) => {
    console.log(key,"update-key")
    const newRules = group.rules.map(item => {
      if (item.id === ruleId && !item.rules) {
        const updatedRule = { ...item, [key]: value };
        console.log(updatedRule,"updatedRule");
        

        if (key === 'field') {
          const newField = staticFields.find(f => f.name === value);
          updatedRule.operator = newField.operators[0];
          updatedRule.value = newField.type === 'boolean' ? false : '';
        }
        
        return updatedRule;
      }
      return item;
    });
    updateGroup(group.id, 'rules', newRules);
  };

  const updateNestedGroup = (groupId, key, value) => {
    const newRules = group.rules.map(item => {
      if (item.id === groupId && item.rules) {
        return { ...item, [key]: value };
      }
      return item;
    });
    updateGroup(group.id, 'rules', newRules);
  };

  const handleCombinatorChange = (event) => {
    updateGroup(group.id, 'combinator', event.target.value);
  };

  return (
    <div style={isData ? styles.GroupContainer : styles.nestedGroup}>
      
      <div style={styles.groupHeader}>
        <div style={styles.Row}>
          <label>Match:</label>
          <select 
            value={group.combinator}
            onChange={handleCombinatorChange}
            style={styles.combinatorDropdown}
          >
            <option value="and">AND</option>
            <option value="or">OR</option>
          </select>
        </div>

        <div style={styles.buttonRow}>
          <button onClick={addRule} style={styles.addRuleButton}>
            Rule
          </button>
          <button onClick={addGroup} style={styles.addGroupButton}>
            Group
          </button>
          {!isData && (
            <button onClick={() => removeGroup(group.id)}
             style={styles.removeButton}>
              ✕
            </button>
          )}
        </div>
      </div>
      <div style={styles.itemsContainer}>
        {group.rules.map((item, index) => {
          if (item.rules) {
            return (
              <QueryGroup
                key={item.id}
                group={item}
                updateGroup={updateNestedGroup}
                removeGroup={removeItem}
                isRoot={false}
              />
            );
          } else {
            return (
              <RuleData
                key={item.id}
                rule={item}
                index={index}
                updateRule={updateRule}
                removeRule={removeItem}
                removeRow={group.rules.length > 1}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

export { createRule, createGroup };
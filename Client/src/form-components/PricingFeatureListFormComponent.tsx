import React, { useState } from 'react';

import { FormComponentProps } from '@kentico/xperience-admin-base';
import { FormEditMode, FormItemWrapper } from '@kentico/xperience-admin-components';

interface PricingFeature {
    key: string;
    value: string;
}

export const PricingFeatureListFormComponent = (props: FormComponentProps) => {
    const [features, setFeatures] = useState<PricingFeature[]>(() =>
        parseFeatures(props.value as string)
    );

    const notify = (updated: PricingFeature[]) => {
        props.onChange?.(JSON.stringify(updated));
    };

    const updateField = (index: number, field: keyof PricingFeature, val: string) => {
        const updated = features.map((f, i) =>
            i === index ? { ...f, [field]: val } : f
        );
        setFeatures(updated);
        notify(updated);
    };

    const addRow = () => {
        const updated = [...features, { key: '', value: '' }];
        setFeatures(updated);
        notify(updated);
    };

    const removeRow = (index: number) => {
        const updated = features.filter((_, i) => i !== index);
        setFeatures(updated);
        notify(updated);
    };

    const readOnly =
        props.editMode === FormEditMode.ReadOnly ||
        props.editMode === FormEditMode.Disabled;

    return (
        <FormItemWrapper
            label={props.label}
            explanationText={props.explanationText}
            invalid={props.invalid}
            validationMessage={props.validationMessage}
            markAsRequired={props.required}
            labelIcon={props.tooltip ? 'xp-i-circle' : undefined}
            labelIconTooltip={props.tooltip}
            editMode={props.editMode}
        >
            <div style={{ width: '100%', marginBottom: '4px' }}>
                {features.length > 0 && (
                    <table style={tableStyle}>
                        <thead>
                            <tr>
                                <th style={thStyle}>Feature</th>
                                <th style={thStyle}>Value</th>
                                {!readOnly && <th style={{ ...thStyle, width: '36px' }} />}
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((f, i) => (
                                <tr key={i} style={trStyle}>
                                    <td style={tdStyle}>
                                        <input
                                            type="text"
                                            value={f.key}
                                            disabled={readOnly}
                                            onChange={e => updateField(i, 'key', e.target.value)}
                                            placeholder="Feature name"
                                            style={inputStyle}
                                        />
                                    </td>
                                    <td style={tdStyle}>
                                        <input
                                            type="text"
                                            value={f.value}
                                            disabled={readOnly}
                                            onChange={e => updateField(i, 'value', e.target.value)}
                                            placeholder="Value"
                                            style={inputStyle}
                                        />
                                    </td>
                                    {!readOnly && (
                                        <td style={{ ...tdStyle, textAlign: 'center' as const }}>
                                            <button
                                                type="button"
                                                title="Remove row"
                                                onClick={() => removeRow(i)}
                                                style={removeBtnStyle}
                                            >
                                                ✕
                                            </button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {!readOnly && (
                    <button
                        type="button"
                        onClick={addRow}
                        style={addBtnStyle}
                    >
                        + Add feature
                    </button>
                )}

                {readOnly && features.length === 0 && (
                    <span style={{ color: '#999', fontSize: '13px' }}>No features defined.</span>
                )}
            </div>
        </FormItemWrapper>
    );
};

const parseFeatures = (json: string): PricingFeature[] => {
    try {
        const parsed = JSON.parse(json || '[]');
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

/* ── Styles ── */

const tableStyle: React.CSSProperties = {
    width: '100%',
    borderCollapse: 'collapse',
    marginBottom: '8px',
    fontSize: '13px',
};

const thStyle: React.CSSProperties = {
    padding: '5px 8px',
    textAlign: 'left',
    fontWeight: 600,
    fontSize: '11px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#666',
    borderBottom: '2px solid #ddd',
};

const trStyle: React.CSSProperties = {
    borderBottom: '1px solid #eee',
};

const tdStyle: React.CSSProperties = {
    padding: '4px 4px',
};

const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '5px 8px',
    border: '1px solid #ccc',
    borderRadius: '3px',
    fontSize: '13px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
};

const removeBtnStyle: React.CSSProperties = {
    background: 'none',
    border: '1px solid #ddd',
    borderRadius: '3px',
    cursor: 'pointer',
    padding: '3px 7px',
    color: '#c0392b',
    fontSize: '12px',
    lineHeight: 1,
};

const addBtnStyle: React.CSSProperties = {
    marginTop: '4px',
    padding: '6px 14px',
    background: '#0050a0',
    color: '#fff',
    border: 'none',
    borderRadius: '3px',
    cursor: 'pointer',
    fontSize: '13px',
    fontFamily: 'inherit',
};

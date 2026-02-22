using System.Threading.Tasks;

using Kentico.Xperience.Admin.Base.FormAnnotations;
using Kentico.Xperience.Admin.Base.Forms;

namespace DancingGoat.AdminComponents.FormComponents.PricingFeatureList
{
    /// <summary>
    /// Admin UI form component that renders an interactive key/value pair editor.
    /// The value is stored as a JSON array string: [{"key":"...","value":"..."}]
    /// </summary>
    [ComponentAttribute(typeof(PricingFeatureListComponentAttribute))]
    public class PricingFeatureListFormComponent : FormComponent<PricingFeatureListFormComponentClientProperties, string>
    {
        /// <summary>
        /// Identifies the React component exported from the client module.
        /// Convention: @{orgName}/{projectName}/{ComponentName}
        /// The React export must be named PricingFeatureListFormComponent.
        /// </summary>
        public override string ClientComponentName => "@dancinggoat/admin/PricingFeatureList";


        protected override Task ConfigureClientProperties(PricingFeatureListFormComponentClientProperties clientProperties)
        {
            base.ConfigureClientProperties(clientProperties);

            if (string.IsNullOrEmpty(clientProperties.Value))
            {
                // Ensure the client starts with a valid empty array rather than null.
                clientProperties.Value = "[]";
            }

            return Task.CompletedTask;
        }
    }


    /// <summary>
    /// Client-side properties passed to the React component.
    /// </summary>
    public class PricingFeatureListFormComponentClientProperties : FormComponentClientProperties<string>
    {
    }
}

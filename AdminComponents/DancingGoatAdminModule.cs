using CMS;
using CMS.Core;

using Kentico.Xperience.Admin.Base;

[assembly: RegisterModule(typeof(DancingGoat.AdminComponents.DancingGoatAdminModule))]

namespace DancingGoat.AdminComponents
{
    /// <summary>
    /// Registers the Dancing Goat admin client JavaScript module so that
    /// custom React form components (e.g. PricingFeatureList) are served
    /// to the Xperience administration interface.
    /// </summary>
    internal class DancingGoatAdminModule : AdminModule
    {
        public DancingGoatAdminModule()
            : base("DancingGoat.Admin")
        {
        }


        protected override void OnInit()
        {
            base.OnInit();

            // Links this module to the compiled webpack bundle in Client/dist/
            // orgName + projectName must match webpack.config.js and the csproj AdminOrgName/AdminClientPath.
            RegisterClientModule("dancinggoat", "admin");
        }
    }
}

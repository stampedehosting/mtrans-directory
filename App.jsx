import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Phone, Search, ExternalLink, MapPin, Clock, Car, Truck, Building2, Award, Users, Stethoscope } from 'lucide-react'
import './App.css'

// Import available images
import stairChairIcon from './assets/IMG_6823.png'
import mtransLogo from './assets/IMG_6804.png'
import mtransVan from './assets/IMG_6854.jpeg'
import stairChairAction from './assets/IMG_6855.png'
import wheelchairVan from './assets/IMG_6856.jpeg'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  // Insurance Plans with real logos and direct links
  const insurancePlans = [
    {
      name: 'ModivCare (Medi-Cal)',
      category: 'medi-cal',
      phone: '877-917-8166',
      description: 'Request MTRANS ID #51584 for Medi-Cal transportation',
      link: 'https://www.modivcare.com/members/california/',
      website: 'https://www.modivcare.com',
      icon: Building2,
      color: 'bg-blue-500',
      featured: true,
      instructions: 'Call and request MTRANS ID #51584'
    },
    {
      name: 'Kaiser Permanente Transportation',
      category: 'private',
      phone: '800-464-4000',
      description: 'Getting Help With Transportation for Kaiser members',
      link: 'https://healthy.kaiserpermanente.org/northern-california/health-wellness/transportation',
      website: 'https://healthy.kaiserpermanente.org',
      icon: Stethoscope,
      color: 'bg-green-500',
      featured: true,
      instructions: 'Kaiser Transport Hub NorCal - Call for scheduling'
    },
    {
      name: 'Veterans Transportation Program (VTP)',
      category: 'veterans',
      phone: '877-222-8387',
      description: 'VA Health Benefits Transportation Program',
      link: 'https://www.va.gov/health-care/get-reimbursed-for-travel-pay/',
      website: 'https://www.va.gov',
      icon: Award,
      color: 'bg-red-500',
      featured: true,
      instructions: 'Call VA Transportation Service for eligibility'
    },
    {
      name: 'United HealthCare Transportation',
      category: 'medicare',
      phone: '877-424-2400',
      description: 'Medicare transportation benefits for UHC members',
      link: 'https://www.uhc.com/member-resources/medicare-advantage-dsnp/transportation-benefits',
      website: 'https://www.uhc.com',
      icon: Users,
      color: 'bg-purple-500',
      featured: true,
      instructions: 'Medicare Advantage members - verify coverage'
    },
    {
      name: 'Partnership HealthPlan Transportation',
      category: 'managed-care',
      phone: '866-828-2303',
      description: 'Transportation Services for Partnership members',
      link: 'https://www.partnershiphp.org/Members/Medi-Cal/Pages/Transportation-Services.aspx',
      website: 'https://www.partnershiphp.org',
      icon: Building2,
      color: 'bg-orange-500',
      featured: false,
      instructions: 'Available Monday-Friday 7am-7pm'
    },
    {
      name: 'Alameda Alliance Transportation',
      category: 'managed-care',
      phone: '855-891-7171',
      description: 'FAQs - Alameda Alliance for Health transportation',
      link: 'https://www.alamedaalliance.org/members/benefits-services/transportation/',
      website: 'https://www.alamedaalliance.org',
      icon: Building2,
      color: 'bg-teal-500',
      featured: false,
      instructions: 'Alameda County residents'
    },
    {
      name: 'Anthem Blue Cross Transportation',
      category: 'private',
      phone: '877-931-4755',
      description: 'Medical transportation for Anthem members',
      link: 'https://www.anthem.com/ca/medicaid/benefits/transportation/',
      website: 'https://www.anthem.com',
      icon: Building2,
      color: 'bg-indigo-500',
      featured: false,
      instructions: 'Anthem Medi-Cal members'
    },
    {
      name: 'Oakland Elderly & Disabled Transport',
      category: 'municipal',
      phone: '510-319-7430',
      description: 'Transportation for elderly and disabled Oakland residents',
      link: 'tel:5103197430',
      website: 'tel:5103197430',
      icon: Car,
      color: 'bg-gray-500',
      featured: false,
      instructions: 'Oakland residents - call MTRANS directly'
    },
    {
      name: 'UBER WAV (Wheelchair Accessible)',
      category: 'private',
      phone: '1-800-UBER-WAV',
      description: 'Wheelchair accessible rideshare services',
      link: 'https://www.uber.com/us/en/ride/uberwav/',
      website: 'https://www.uber.com',
      icon: Truck,
      color: 'bg-black',
      featured: false,
      instructions: 'Available in select areas - app booking'
    }
  ]

  // Transport Companies with enhanced details and website links
  const transportCompanies = [
    {
      name: 'MTRANS',
      phone: '510-319-7430',
      services: 'Gurney Transport, Wheelchair, Stair Chair (180 steps)',
      area: '660 Mile Range: Los Angeles, Las Vegas, Oregon, Idaho',
      specialty: 'ModivCare ID #51584',
      website: 'tel:5103197430',
      featured: true
    },
    {
      name: 'Alameda Alliance Transportation',
      phone: '855-891-7171',
      services: 'Medical Transport, Wheelchair Services',
      area: 'Alameda County',
      specialty: 'Insurance billing available',
      website: 'https://www.alamedaalliance.org'
    },
    {
      name: 'Kaiser Transport Hub NorCal',
      phone: '833-226-6760',
      services: 'Kaiser Medi-Cal Transportation',
      area: 'Northern California',
      specialty: 'Kaiser members only',
      website: 'https://healthy.kaiserpermanente.org'
    },
    {
      name: 'East Bay ParaTransit',
      phone: '510-287-5000',
      services: 'Specialized Transportation',
      area: 'East Bay',
      specialty: 'ADA compliant vehicles',
      website: 'https://www.eastbayparatransit.org'
    },
    {
      name: 'One Access Medical Transportation',
      phone: '510-648-2085',
      services: 'NEMT, Wheelchair Transport',
      area: 'Bay Area',
      specialty: 'Non-emergency medical transport',
      website: 'https://www.oneaccesstrans.com'
    },
    {
      name: 'FIRST AID TRANSPORTATION',
      phone: '510-479-7328',
      services: 'Emergency & Non-Emergency',
      area: 'Oakland Area',
      specialty: 'Emergency response available',
      website: 'tel:5104797328'
    },
    {
      name: 'Wheelcare Express',
      phone: '510-436-5040',
      services: 'Wheelchair Transportation',
      area: 'Bay Area',
      specialty: 'Wheelchair specialists',
      website: 'tel:5104365040'
    },
    {
      name: 'America West Medical Transport',
      phone: '888-678-6801',
      services: 'Medical Transport',
      area: 'West Coast',
      specialty: 'Long distance transport',
      website: 'https://www.americawesttransport.com'
    },
    {
      name: 'Majestic Care Transport',
      phone: '510-303-7822',
      services: 'Medical Transportation',
      area: 'Bay Area',
      specialty: 'Compassionate care',
      website: 'tel:5103037822'
    },
    {
      name: 'Eagle Ambulance',
      phone: '800-304-6985',
      services: 'Ambulance Services',
      area: 'Northern California',
      specialty: 'Emergency ambulance',
      website: 'https://www.eagleambulance.com'
    },
    {
      name: 'Falcon Ambulance',
      phone: '510-223-1171',
      services: 'Non-Emergency Transport',
      area: 'Bay Area',
      specialty: 'Medical transport',
      website: 'tel:5102231171'
    },
    {
      name: 'Royal Ambulance',
      phone: '877-995-6161',
      services: 'Ambulance Transport',
      area: 'California',
      specialty: 'Statewide coverage',
      website: 'https://www.royalambulance.com'
    },
    {
      name: 'Bay Medic Ambulance',
      phone: '925-689-9000',
      services: 'Emergency Medical Services',
      area: 'Bay Area',
      specialty: 'Emergency response',
      website: 'tel:9256899000'
    },
    {
      name: 'AMR San Francisco',
      phone: '415-931-3900',
      services: 'Emergency Medical Response',
      area: 'San Francisco Bay Area',
      specialty: 'Emergency ambulance services',
      website: 'https://www.amr.net'
    },
    {
      name: 'Trust Medical Transportation (TMT)',
      phone: '510-648-2085',
      services: 'NEMT, Wheelchair, Gurney Transport',
      area: 'Bay Area',
      specialty: 'Reliable NEMT services',
      website: 'https://www.trustmtrans.com'
    }
  ]

  const categories = [
    { id: 'all', name: 'All Insurance Plans' },
    { id: 'medi-cal', name: 'Medi-Cal Programs' },
    { id: 'medicare', name: 'Medicare & Senior' },
    { id: 'private', name: 'Private Insurance' },
    { id: 'veterans', name: 'Veterans & Government' },
    { id: 'managed-care', name: 'Managed Care' },
    { id: 'municipal', name: 'Municipal Programs' }
  ]

  const filteredPlans = insurancePlans.filter(plan => {
    const matchesSearch = plan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         plan.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || plan.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">
      {/* Header - Minimal MTRANS branding (5%) */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <img src={mtransLogo} alt="MTRANS" className="w-8 h-8" />
                <span className="text-lg font-semibold text-gray-900">MTRANS</span>
              </div>
              <Badge variant="outline" className="text-xs">510 319 7430</Badge>
            </div>
            <div className="text-sm text-gray-600 text-center sm:text-right">
              660 Mile Range: Los Angeles • Las Vegas • Oregon • Idaho
            </div>
          </div>
        </div>
      </header>

      {/* Main Content - Directory Focus (95%) */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Insurance Transport Benefits Directory
          </h1>
          <p className="text-xl text-gray-600 mb-4">
            Find your insurance plan and click to access transportation benefits
          </p>
          
          {/* MTRANS Equipment Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-4">
              <img src={mtransVan} alt="MTRANS Van with Equipment" className="w-full h-32 object-cover rounded-lg mb-2" />
              <p className="text-sm font-medium text-gray-700">Professional Medical Transport</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4">
              <img src={stairChairAction} alt="Stair Chair Service" className="w-full h-32 object-cover rounded-lg mb-2" />
              <p className="text-sm font-medium text-gray-700">Stair Chair Service (180 steps)</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-4">
              <img src={wheelchairVan} alt="Wheelchair Accessible Van" className="w-full h-32 object-cover rounded-lg mb-2" />
              <p className="text-sm font-medium text-gray-700">Wheelchair Accessible Transport</p>
            </div>
          </div>
          
          {/* Search */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search insurance plans..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(category => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className="text-sm"
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Insurance Plans Grid */}
        <section className="mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Click Your Insurance Plan for Transport Benefits</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPlans.map((plan, index) => {
              const IconComponent = plan.icon
              return (
                <Card key={index} className={`hover:shadow-lg transition-all duration-200 cursor-pointer ${plan.featured ? 'ring-2 ring-blue-500 bg-blue-50' : ''}`}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${plan.color}`}>
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                      </div>
                      {plan.featured && <Badge className="bg-blue-500">Featured</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-3">{plan.description}</p>
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                      <p className="text-sm font-medium text-yellow-800">{plan.instructions}</p>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-700">
                        <Phone className="w-4 h-4 mr-2" />
                        <a href={`tel:${plan.phone}`} className="hover:text-blue-600 font-medium">
                          {plan.phone}
                        </a>
                      </div>
                      <div className="flex space-x-2">
                        <Button 
                          className="flex-1 bg-blue-600 hover:bg-blue-700" 
                          onClick={() => window.open(plan.link, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Access Benefits
                        </Button>
                        <Button 
                          variant="outline"
                          className="flex-1" 
                          onClick={() => window.open(plan.website, '_blank')}
                        >
                          Visit Website
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </section>

        {/* Transport Companies Directory */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Other Medical Transport Companies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {transportCompanies.map((company, index) => (
              <Card key={index} className={`hover:shadow-md transition-shadow ${company.featured ? 'ring-2 ring-green-500 bg-green-50' : ''}`}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{company.name}</h3>
                    {company.featured && <Badge variant="outline" className="text-green-700 border-green-300">MTRANS</Badge>}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Phone className="w-3 h-3 mr-2" />
                      <a href={`tel:${company.phone}`} className="hover:text-blue-600 font-medium">
                        {company.phone}
                      </a>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-2" />
                      {company.area}
                    </div>
                    <div className="flex items-start">
                      <Clock className="w-3 h-3 mr-2 mt-0.5" />
                      {company.services}
                    </div>
                    {company.specialty && (
                      <div className="bg-gray-100 rounded px-2 py-1 text-xs font-medium text-gray-700">
                        {company.specialty}
                      </div>
                    )}
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full"
                    onClick={() => window.open(company.website, '_blank')}
                  >
                    <ExternalLink className="w-3 h-3 mr-2" />
                    Visit Website
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 bg-blue-600 rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Need Transport Advice?</h2>
          <p className="text-lg mb-6">Call MTRANS for referrals, eligibility verification, and transport advice</p>
          <div className="flex items-center justify-center space-x-4">
            <Phone className="w-6 h-6" />
            <a href="tel:5103197430" className="text-2xl font-bold hover:underline">510 319 7430</a>
          </div>
          <p className="mt-4 text-blue-100">30 years of experience • 35,000+ hospital discharges</p>
        </section>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
          <p className="mb-2">This directory compiles available medical transportation resources. Contact providers directly to verify services and coverage.</p>
          <p className="font-medium">MTRANS: 510 319 7430 • ModivCare ID #51584 • "No Patient denied transport for lack of financial means"</p>
        </footer>
      </main>
    </div>
  )
}

export default App

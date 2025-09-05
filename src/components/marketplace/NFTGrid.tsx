'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Play, ExternalLink, Grid, List } from 'lucide-react'
import { Button } from '@/components/ui/Button'

// Mock NFT data
const mockNFTs = [
  {
    id: '1',
    name: 'Ananse and the Wisdom Pot',
    description: 'Traditional Akan folklore about how wisdom came to be scattered across the world. This story teaches us about humility and the sharing of knowledge.',
    creator: 'kwame.nyigba.eth',
    price: '0.5 ETH',
    priceUSD: '$1,235',
    category: 'Folklore',
    origin: 'Akan',
    language: 'Twi',
    hasAudio: true,
    likes: 24,
    views: 156,
    createdAt: '2024-01-15',
    lastSale: '0.45 ETH'
  },
  {
    id: '2',
    name: 'Adowa Dance Sequence',
    description: 'Traditional Ashanti ceremonial dance preserved in digital art format, showing the graceful movements and cultural significance.',
    creator: 'ama.nyigba.eth',
    price: '0.8 ETH',
    priceUSD: '$1,976',
    category: 'Dance',
    origin: 'Ashanti',
    language: 'Twi',
    hasAudio: false,
    likes: 31,
    views: 203,
    createdAt: '2024-01-12',
    lastSale: '0.7 ETH'
  },
  {
    id: '3',
    name: 'Kente Pattern Stories',
    description: 'The symbolic meanings behind traditional Kente cloth patterns, each telling a unique story of African heritage.',
    creator: 'kofi.nyigba.eth',
    price: '1.2 ETH',
    priceUSD: '$2,964',
    category: 'Textiles',
    origin: 'Ewe',
    language: 'Ewe',
    hasAudio: false,
    likes: 18,
    views: 89,
    createdAt: '2024-01-10',
    lastSale: '1.0 ETH'
  },
  {
    id: '4',
    name: 'Griot Songs of Mali',
    description: 'Ancient praise songs and historical narratives from West African griots, preserving centuries of oral tradition.',
    creator: 'amadou.nyigba.eth',
    price: '0.7 ETH',
    priceUSD: '$1,729',
    category: 'Music',
    origin: 'Mandinka',
    language: 'Mandinka',
    hasAudio: true,
    likes: 42,
    views: 298,
    createdAt: '2024-01-08',
    lastSale: '0.6 ETH'
  },
  {
    id: '5',
    name: 'Yoruba Proverbs Collection',
    description: 'A collection of traditional Yoruba proverbs that convey wisdom about life, relationships, and community.',
    creator: 'folake.nyigba.eth',
    price: '0.3 ETH',
    priceUSD: '$741',
    category: 'Oral History',
    origin: 'Yoruba',
    language: 'Yoruba',
    hasAudio: true,
    likes: 15,
    views: 67,
    createdAt: '2024-01-05',
    lastSale: '0.25 ETH'
  },
  {
    id: '6',
    name: 'Igbo Masquerade Traditions',
    description: 'Digital preservation of traditional Igbo masquerade ceremonies and their cultural significance in community life.',
    creator: 'chidi.nyigba.eth',
    price: '0.9 ETH',
    priceUSD: '$2,223',
    category: 'Ceremonies',
    origin: 'Igbo',
    language: 'Igbo',
    hasAudio: false,
    likes: 28,
    views: 134,
    createdAt: '2024-01-03',
    lastSale: '0.8 ETH'
  }
]

export function NFTGrid() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 12

  // Calculate pagination
  const totalPages = Math.ceil(mockNFTs.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentNFTs = mockNFTs.slice(startIndex, startIndex + itemsPerPage)

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {mockNFTs.length} Cultural NFTs
          </h2>
          <p className="text-gray-600">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, mockNFTs.length)} of {mockNFTs.length}
          </p>
        </div>

        {/* View toggle */}
        <div className="flex items-center space-x-2">
          <Button
            variant={viewMode === 'grid' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* NFT Grid/List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {currentNFTs.map((nft, index) => (
            <NFTCard key={nft.id} nft={nft} index={index} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {currentNFTs.map((nft, index) => (
            <NFTListItem key={nft.id} nft={nft} index={index} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center space-x-2">
          <Button
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            Previous
          </Button>
          
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <Button
              key={page}
              variant={currentPage === page ? 'primary' : 'ghost'}
              size="sm"
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </Button>
          ))}

          <Button
            variant="outline"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  )
}

function NFTCard({ nft, index }: { nft: typeof mockNFTs[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300"
    >
      <Link href={`/nft/${nft.id}`}>
        <div className="relative aspect-square overflow-hidden">
          {/* Placeholder for NFT image */}
          <div className="w-full h-full bg-gradient-to-br from-primary-400 via-secondary-400 to-accent-400 relative">
            <div className="absolute inset-0 bg-black/10" />
            
            {/* Audio indicator */}
            {nft.hasAudio && (
              <div className="absolute top-3 left-3">
                <div className="bg-black/50 backdrop-blur-sm text-white p-2 rounded-lg">
                  <Play className="w-4 h-4" />
                </div>
              </div>
            )}

            {/* Category badge */}
            <div className="absolute bottom-3 left-3">
              <span className="bg-white/90 backdrop-blur-sm text-gray-900 text-xs font-medium px-2 py-1 rounded-full">
                {nft.category}
              </span>
            </div>

            {/* Like button */}
            <div className="absolute top-3 right-3">
              <button 
                className="bg-white/20 backdrop-blur-sm text-white p-2 rounded-lg hover:bg-white/30 transition-colors"
                onClick={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  // Handle like
                }}
              >
                <Heart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="p-6">
          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors line-clamp-1">
            {nft.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">
            {nft.description}
          </p>

          {/* Metadata */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Creator</span>
              <span className="font-medium text-gray-900">{nft.creator}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Origin</span>
              <span className="font-medium text-gray-900">{nft.origin}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>Language</span>
              <span className="font-medium text-gray-900">{nft.language}</span>
            </div>
          </div>

          {/* Price and stats */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold text-gray-900">{nft.price}</div>
              <div className="text-xs text-gray-500">{nft.priceUSD}</div>
            </div>
            <div className="flex items-center space-x-4 text-gray-500">
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span className="text-sm">{nft.likes}</span>
              </div>
              <div className="text-sm">{nft.views} views</div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

function NFTListItem({ nft, index }: { nft: typeof mockNFTs[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.05 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-all duration-300"
    >
      <Link href={`/nft/${nft.id}`} className="block">
        <div className="flex items-center space-x-6">
          {/* Thumbnail */}
          <div className="w-20 h-20 bg-gradient-to-br from-primary-400 via-secondary-400 to-accent-400 rounded-xl flex-shrink-0 relative">
            <div className="absolute inset-0 bg-black/10 rounded-xl" />
            {nft.hasAudio && (
              <div className="absolute top-1 right-1">
                <div className="bg-black/50 backdrop-blur-sm text-white p-1 rounded">
                  <Play className="w-2 h-2" />
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 mb-1 truncate">{nft.name}</h3>
                <p className="text-sm text-gray-600 mb-2 line-clamp-1">{nft.description}</p>
                <div className="flex items-center space-x-4 text-xs text-gray-500">
                  <span>{nft.creator}</span>
                  <span>•</span>
                  <span>{nft.origin}</span>
                  <span>•</span>
                  <span>{nft.category}</span>
                </div>
              </div>

              <div className="text-right flex-shrink-0 ml-4">
                <div className="font-semibold text-gray-900">{nft.price}</div>
                <div className="text-xs text-gray-500">{nft.priceUSD}</div>
                <div className="flex items-center justify-end space-x-3 mt-2 text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Heart className="w-3 h-3" />
                    <span className="text-xs">{nft.likes}</span>
                  </div>
                  <div className="text-xs">{nft.views} views</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

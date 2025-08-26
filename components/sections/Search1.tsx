
import Link from "next/link"
import HeroSearch from '../elements/HeroSearch'

export default function Search1() {
	return (
		<>

			<section className="box-section box-search-advance-home10 background-100">
				<div className="container" style={{ maxWidth: '800px' }}>
					<div className="box-search-advance background-card wow fadeIn" style={{ padding: '30px' }}>
						<div className="box-top-search">
							<div className="left-top-search">
								<Link className="category-link text-sm-bold btn-click active" href="#">Aracınızı satın</Link>
							</div>
							<div className="right-top-search d-none d-md-flex">
								<Link className="text-sm-medium need-some-help" href="/contact">Aracımı bulamıyorum</Link>
							</div>
						</div>
						<HeroSearch />
					</div>
				</div>
			</section>
		</>
	)
}
